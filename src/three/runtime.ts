/** Everything that needs three.js, behind one dynamic import so the entrance loads without it. */
import { engine } from './engine';
import { Stage } from './stage';
/** The room of a single piece, on the engine that the walk draws with too. */
export const stageOf = (): Stage => { const on = engine(); return on.stage ??= new Stage(on); };
export { thumb } from './thumbs';
export { builders } from './models';
