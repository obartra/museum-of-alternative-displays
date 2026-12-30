/**
 * The moment of a piece's own time that its photograph shows, and at which its model begins. Most show themselves well after a few seconds.
 * One shows the time in some moments and not in others: the tablet is wiped, empty for a quarter of a second, and written on. It is photographed empty, since
 * a photograph cannot keep time. Its model begins while it is being wiped, a little earlier than it would, so that it is empty again after its first second,
 * which is what the picture in front of it shows until the hall is there (scripts/stands.mjs).
 */
const MOMENT: Record<string, [photograph: number, begins: number]> = { 'cholesteric-lcd': [0.35, -0.7] };
export const momentOf = (id: string): number => MOMENT[id]?.[0] ?? 2.6;
export const beginsAt = (id: string): number => MOMENT[id]?.[1] ?? 2.6;
/** The same as the first for the still picture of a piece on its stand, if it has a moment of its own. */
export const shownAt = (id: string): number | undefined => MOMENT[id]?.[0];
