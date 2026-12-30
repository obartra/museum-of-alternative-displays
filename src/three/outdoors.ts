import { THREE, type Spot, type V3 } from './kit';

/**
 * What is too large for any hall is shown over the town, outside the windows. It belongs to a piece, and is put where it
 * belongs in the world whatever the block of that piece does.
 */
export interface Place {
  /** Where one stands in the world to have it in the middle of the window, and which way it is from there: 0 is straight out, and more is to the right. */
  from: THREE.Vector3; dir: number;
  /** How far off it is, and how far the ground under it is below the top of a block. */
  far: number; sunk: number;
  /** How high the middle of it is over its ground. */
  high: number;
}
export function outdoors(owner: THREE.Object3D, what: THREE.Object3D, where: (at: THREE.Vector3, alone: boolean) => Place): { night: Spot; show: (camera: THREE.Camera, wide: number) => boolean } {
  const over = new THREE.Group(); over.add(what); over.matrixAutoUpdate = false; over.userData.noFit = true; over.visible = false; owner.add(over);
  const at = new THREE.Vector3(), eye = new THREE.Vector3(), ahead = new THREE.Vector3(), m = new THREE.Matrix4(), was = new THREE.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  let stand: V3 = [0, 0, 1], gaze: V3 = [0, 0, 0];
  const settle = () => {
    owner.updateWorldMatrix(true, false);
    if (was.equals(owner.matrixWorld)) return;
    was.copy(owner.matrixWorld); at.setFromMatrixPosition(owner.matrixWorld);
    const alone = !!(owner.parent as THREE.Scene | null)?.isScene, p = where(at.clone(), alone);
    at.set(p.from.x + Math.sin(p.dir) * p.far, -p.sunk, p.from.z - Math.cos(p.dir) * p.far);
    // at the glass beside the block, half a metre from it, where the show is all there is to see
    if (alone) { stand = [-4.95, 0.65, 1.8]; gaze = [-7.25, 0.68, -0.13]; } else {
      const eye_ = new THREE.Vector3(p.from.x - 2.08, 0.65, -5.75), to = at.clone().setY(p.high - p.sunk).sub(eye_).normalize().multiplyScalar(3).add(eye_);
      stand = owner.worldToLocal(eye_).toArray() as V3; gaze = owner.worldToLocal(to).toArray() as V3;
    }
    over.matrix.copy(owner.matrixWorld).invert().multiply(m.makeRotationY(-p.dir).setPosition(at)); over.matrixWorldNeedsUpdate = true; over.updateMatrixWorld(true);
  };
  return {
    // asked for before the first moment has been drawn, as a link to it does, it still has to be the right window
    night: { room: true, get at() { settle(); return stand; }, get to() { settle(); return gaze; }, fov: 30, sway: { rate: 0.25, reach: 0.01 } },
    /** Whether something so `wide`, there, can be in the picture of this camera. */
    show: (camera, wide) => {
      settle(); eye.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(ahead);
      const to = at.setFromMatrixPosition(over.matrixWorld).sub(eye);
      return (over.visible = to.angleTo(ahead) < 0.8 + Math.asin(Math.min(1, wide / to.length())));
    },
  };
}
