import type { Engine } from './engine';

/** The 3D engine of the site, once there is one. Kept apart from it, so that a page can ask without fetching three.js. */
export const shared: { engine?: Engine } = {};
