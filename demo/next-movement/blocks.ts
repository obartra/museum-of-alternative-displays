import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { trails } from '../../src/data/trails';
import { THREE } from '../../src/three/kit';
import type { Hall } from '../../src/three/walk/hall';
import { buildDecals, type DecalOptions, type Hung } from '../../src/three/walk/decals';
import * as plan from '../../src/three/walk/plan';
import type { Stands } from '../../src/three/walk/stands';

/**
 * Where the blocks stand, for the ideas that need them elsewhere. The museum works its hall out once, from `plan.places`.
 * Here those places are changed, and everything that was made from them is carried along: blocks, plates, pictures and models.
 */
export type Order = 'museum' | 'row' | 'belt';
export interface Spot { x: number; z: number; side: -1 | 1; hall: number }

/** The museum as it is. */
export const asBuilt: Spot[] = plan.places.map((p) => ({ x: p.x, z: p.z, side: p.side, hall: p.hall }));

/** Idea 1: in each hall along the windows in order, then across the aisle and back along the blind wall. */
export const inRows: Spot[] = plan.places.map((p) => {
  const mates = plan.places.filter((q) => q.hall === p.hall), n = mates.length, i = mates.indexOf(p), cols = Math.ceil(n / 2), first = mates[0].x;
  const side = i < cols ? -1 : 1, col = i < cols ? i : 2 * cols - 1 - i;
  return { x: first + col * plan.PITCH, z: side * plan.ROW, side, hall: p.hall };
});

/** Far enough off that a block put there is neither seen nor counted as near. */
const AWAY = -1000;

export class Blocks {
  order: Order = 'museum';
  /** Idea 4: which number in the collection is in front of the visitor. It takes every value between two of them on the way. */
  at = 0;
  /** Where the visitor of idea 4 stands: in the middle of a hall, at the windows. */
  post = { x: 0, hall: 1 };
  /** For a long jump, the pieces between are left out: the place in the row of each piece meanwhile, or NaN for one that is left out. */
  gap?: (i: number) => number;

  private many: { mesh: THREE.InstancedMesh; own: THREE.Matrix4[]; of: number[] }[] = [];
  private quads: { mesh: THREE.Mesh; pos: Float32Array; nor: Float32Array }[] = [];
  private lines: Record<'museum' | 'row', THREE.Object3D[]> = { museum: [], row: [] };
  private hung: Record<Order, Hung[]>;
  private inner: { anchor: THREE.Group; shade: THREE.Mesh }[];

  constructor(private stands: Stands, private hall: Hall, private words: DecalOptions) {
    const n = plan.places.length, inv = asBuilt.map((s) => this.frame(s).invert());
    const kids = stands.group.children, m = new THREE.Matrix4();
    const glowing = kids.filter((o): o is THREE.InstancedMesh => (o as THREE.InstancedMesh).isInstancedMesh);
    for (const mesh of glowing) {
      // the blocks are one for each piece, in order. The pools of light on the floor are fewer: each belongs to the piece it lies in front of
      const of: number[] = [], own: THREE.Matrix4[] = [];
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, m);
        const x = m.elements[12], z = m.elements[14];
        const k = mesh.count === n ? i : asBuilt.findIndex((s) => Math.abs(s.x - x) < 0.01 && Math.sign(z) === s.side);
        of.push(k); own.push(inv[k].clone().multiply(m));
      }
      this.many.push({ mesh, own, of });
    }
    // the numerals and the name plates: eight corners for each piece, in order
    for (const o of kids) {
      const mesh = o as THREE.Mesh, g = mesh.geometry;
      if (!mesh.isMesh || (mesh as THREE.InstancedMesh).isInstancedMesh || g.getAttribute('position').count !== 8 * n) continue;
      const pos = new Float32Array(24 * n), nor = new Float32Array(24 * n), v = new THREE.Vector3(), turn = new THREE.Matrix3();
      for (let i = 0; i < 8 * n; i++) {
        const k = i >> 3;
        v.fromBufferAttribute(g.getAttribute('position'), i).applyMatrix4(inv[k]).toArray(pos, i * 3);
        v.fromBufferAttribute(g.getAttribute('normal'), i).applyMatrix3(turn.setFromMatrix4(inv[k])).toArray(nor, i * 3);
      }
      mesh.frustumCulled = false;
      this.quads.push({ mesh, pos, nor });
    }
    this.inner = (stands as unknown as { stands: { anchor: THREE.Group; shade: THREE.Mesh }[] }).stands;
    // what is painted for the order of the museum: the trails on the floor and the portraits on the wall
    for (const o of hall.shell.children) {
      const mat = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (mat?.polygonOffset && (mat.alphaMap || mat.polygonOffsetFactor <= -4)) this.lines.museum.push(o);
    }
    this.hung = { museum: hall.hung, row: [], belt: [] };
  }

  private frame(s: Spot, out = new THREE.Matrix4()): THREE.Matrix4 { return out.makeRotationY(s.side < 0 ? 0 : Math.PI).setPosition(s.x, 0, s.z); }

  /** Where a piece stands in idea 4 at this moment. */
  private onBelt(i: number): Spot {
    const bay = plan.bayOf(this.post.hall), x = this.post.x + ((this.gap ? this.gap(i) : i) - this.at) * plan.PITCH;
    const shown = x > bay.from + 1.4 && x < bay.to - 1.4;
    return { x: shown ? x : AWAY, z: -plan.ROW, side: -1, hall: this.post.hall };
  }

  /** Put the blocks in this order, or, in idea 4, where they are now. */
  set(order: Order): void {
    const changed = order !== this.order, m = new THREE.Matrix4(), v = new THREE.Vector3(), turn = new THREE.Matrix3();
    this.order = order;
    const spots = order === 'museum' ? asBuilt : order === 'row' ? inRows : plan.places.map((_, i) => this.onBelt(i));
    const frames = spots.map((s) => this.frame(s));
    spots.forEach((s, i) => {
      Object.assign(plan.places[i], s);
      const { anchor, shade } = this.inner[i];
      anchor.position.set(s.x, 0, s.z); anchor.rotation.y = s.side < 0 ? 0 : Math.PI;
      shade.position.x = s.x; shade.position.z = s.z;
    });
    for (const { mesh, own, of } of this.many) { own.forEach((o, i) => mesh.setMatrixAt(i, m.multiplyMatrices(frames[of[i]], o))); mesh.instanceMatrix.needsUpdate = true; }
    for (const { mesh, pos, nor } of this.quads) {
      const p = mesh.geometry.getAttribute('position') as THREE.BufferAttribute, q = mesh.geometry.getAttribute('normal') as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const f = frames[i >> 3];
        v.fromArray(pos, i * 3).applyMatrix4(f); p.setXYZ(i, v.x, v.y, v.z);
        if (changed) { v.fromArray(nor, i * 3).applyMatrix3(turn.setFromMatrix4(f)); q.setXYZ(i, v.x, v.y, v.z); }
      }
      p.needsUpdate = true; if (changed) q.needsUpdate = true;
    }
    if (!changed) return;
    if (order === 'row' && !this.lines.row.length) this.paint();
    for (const o of this.lines.museum) o.visible = order === 'museum';
    for (const o of this.lines.row) o.visible = order === 'row';
    this.hall.hung = this.hung[order];
    this.stands.stale = true;
  }

  /** The trails and the portraits again, for the order of idea 1. The places are in that order when this is called. */
  private paint(): void {
    const { DOOR, FLOOR, BLOCK } = plan;
    trails.forEach((trail, layer) => {
      const stops = trail.stops.map((id) => plan.placeOf(id)).filter((p) => !!p), lift = -4 - 2 * layer;
      if (!stops.length) return;
      const strip = (x1: number, z1: number, x2: number, z2: number, wide = 0.1) => {
        const g = new THREE.PlaneGeometry(Math.hypot(x2 - x1, z2 - z1) + wide, wide);
        g.rotateX(-Math.PI / 2); g.rotateY(-Math.atan2(z2 - z1, x2 - x1)); g.translate((x1 + x2) / 2, FLOOR + 0.014, (z1 + z2) / 2);
        return g;
      };
      const parts: THREE.BufferGeometry[] = [strip(DOOR.x, trail.lane, Math.max(...stops.map((p) => p.x + trail.spur)), trail.lane)];
      for (const p of stops) {
        const x = p.x + trail.spur, end = p.z - p.side * (BLOCK / 2 + 0.34);
        parts.push(strip(x, trail.lane, x, end));
        const dot = new THREE.CircleGeometry(0.21, 32); dot.rotateX(-Math.PI / 2); dot.translate(x, FLOOR + 0.015, end);
        parts.push(dot);
      }
      const line = new THREE.Mesh(mergeGeometries(parts.map((g) => g.toNonIndexed())), new THREE.MeshStandardMaterial({ color: trail.colour, roughness: 0.5, metalness: 0, polygonOffset: true, polygonOffsetFactor: lift, polygonOffsetUnits: lift }));
      line.receiveShadow = true;
      this.hall.shell.add(line); this.lines.row.push(line);
    });
    const people = buildDecals(this.words);
    if (people.mesh) { this.hall.shell.add(people.mesh); this.lines.row.push(people.mesh); }
    this.hung.row = people.hung;
  }
}
