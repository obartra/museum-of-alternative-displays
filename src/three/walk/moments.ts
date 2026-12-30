/**
 * The moment of a piece's own time that its photograph shows, and at which its model begins. Most show themselves well after a few seconds.
 * One shows the time in some moments and not in others. It is photographed in one where it does not, since a photograph cannot keep time.
 */
const MOMENT: Record<string, number> = { 'cholesteric-lcd': 0.05 };
export const momentOf = (id: string): number => MOMENT[id] ?? 2.6;
/** The same for the still picture of a piece on its stand, if it has a moment of its own. */
export const shownAt = (id: string): number | undefined => MOMENT[id];
