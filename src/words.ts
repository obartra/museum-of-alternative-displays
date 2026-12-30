/**
 * The few words a model writes into its own picture, in the language in use. The interface fills this when the
 * language changes (`useLang`); a model reads it when it is built. It imports nothing, so that the scripts that
 * load the models outside the browser can load it too.
 */
export const words: { homage?: string; parts?: Record<PartName, string> | null } = {};

/** The parts of a model that a plate on a lens can name, when its number counts for that part alone. In the still pictures, which serve
 * every language, there is no such plate: whoever makes them sets `parts` to null. */
export type PartName = 'pixel' | 'ribbons' | 'mirror' | 'picture';
