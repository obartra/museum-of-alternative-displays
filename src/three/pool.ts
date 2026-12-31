import { THREE, footprint, type Built } from './kit';
import { TOP } from './room';

/**
 * Scale a model to the top of its block and set it down there. The rule is one for the hall and for the room of a single
 * piece, so a piece is the same size in both and can be handed from the one to the other as it stands.
 * A piece that is already in metres keeps its size.
 */
export function seat(b: Built): void {
  const root = b.root;
  if (root.userData.seated) return;
  root.userData.seated = true;
  const box = footprint(root), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  const s = b.metres ? 1 : Math.min(1.95 / Math.max(size.x, size.z, 0.001), 1.5 / Math.max(size.y, 0.001));
  root.scale.setScalar(s); root.userData.tall = b.metres ? box.max.y : size.y * s;
  if (b.metres) root.position.set(0, TOP, 0); else root.position.set(-c.x * s, -box.min.y * s + TOP, -c.z * s);
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.Material;
    const solid = !mat.transparent && mat.blending === THREE.NormalBlending && mat.colorWrite && !m.userData.noShadow;
    m.castShadow = solid; m.receiveShadow = solid || !!m.userData.shaded;
  });
}

/** Let go of everything a model holds on the graphics card. */
export function shed(root: THREE.Object3D): void {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose?.();
    // a swarm has places and colours of its own on the card
    (m as THREE.InstancedMesh).isInstancedMesh && (m as THREE.InstancedMesh).dispose();
    const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
    for (const mat of mats as THREE.Material[]) {
      for (const v of Object.values(mat)) if (v && (v as THREE.Texture).isTexture) (v as THREE.Texture).dispose();
      // a material with code of its own keeps its pictures there. One that something else still shows is handed over again when it is next drawn
      for (const u of Object.values((mat as THREE.ShaderMaterial).uniforms ?? {})) if ((u?.value as THREE.Texture | null)?.isTexture) (u.value as THREE.Texture).dispose();
      mat.dispose();
    }
  });
}

/** A model that has been made, and how far into its own time it is: whoever takes it over goes on from there. */
export interface Made { built: Built; t: number }

/**
 * The models that have been made and stand nowhere at the moment. The hall and the room of a single piece both put a
 * piece here when they are done with it, and look here before they make one. So a piece is made once for both, and
 * turning back to one seen a moment ago costs nothing. The oldest go when there are too many.
 */
export class Pool {
  private made = new Map<string, Made>();
  constructor(public cap: number) {}
  has(id: string): boolean { return this.made.has(id); }
  take(id: string): Made | undefined { const m = this.made.get(id); this.made.delete(id); return m; }
  put(id: string, built: Built, t: number): void {
    const old = this.made.get(id);
    if (old && old.built !== built) shed(old.built.root);
    this.made.delete(id); this.made.set(id, { built, t });
    while (this.made.size > this.cap) { const [first, m] = this.made.entries().next().value!; this.made.delete(first); shed(m.built.root); }
  }
  clear(): void { for (const m of this.made.values()) shed(m.built.root); this.made.clear(); }
}
