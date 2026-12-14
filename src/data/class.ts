import type { Source } from './schema';
import { early } from './class-a';
import { late } from './class-b';

export const subjects = {
  physics: 'Physics',
  maths: 'Maths',
  design: 'Design and technology',
  history: 'History and credit',
  art: 'Art',
};

export interface Note {
  kind: 'try' | 'guess' | 'work' | 'argue';
  ages: [number, number];
  minutes: number;
  subject: keyof typeof subjects;
  practice: string;
  hook: string;
  pupil: string;
  teacher: string;
  kit?: string;
  view?: string;
  night?: boolean;
  source?: Source;
  also?: Source;
}

export interface Lesson {
  notes: Note[];
}

export const lessons: Record<string, Lesson> = { ...early, ...late };
// Retain the reviewed copy and its translations while these activities are on hold.
export function trialNotes(id: string): Note[] {
  return (lessons[id]?.notes ?? []).filter(n =>
    id !== 'quantum-dot' &&
    !(id === 'led-display' && n.kind === 'try') &&
    !(id === 'shape-display' && n.kind === 'try') &&
    !(id === 'drone-show' && n.kind === 'argue'));
}

export const noteFields = ['hook', 'practice', 'pupil', 'teacher', 'kit'] as const;
export const noteKey = (id: string, n: Note) => `piece.${id}.class.${n.kind}.`;

export function classSources(notes: Note[]): Source[] {
  return notes.flatMap(n => [n.source, n.also].filter((s): s is Source => !!s));
}
