import type { Source } from './schema';
import { early } from './class-a';
import { late } from './class-b';

export const topics = {
  speed: 'Speed and time',
  memory: 'Storing information',
  resolution: 'Image resolution',
  symmetry: 'Rotational symmetry',
  shadow: 'Light and shadows',
  depth: 'Seeing depth with 2 eyes',
  colour: 'Mixing colours',
  reflection: 'Reflection',
  waves: 'Interference of waves',
  fields: 'Electric and magnetic fields',
  materials: 'Properties of materials',
  perspective: 'Perspective',
  polarisation: 'Polarised light',
  motion: 'Seeing movement',
  lenses: 'Lenses and focus',
  circuits: 'Electric circuits',
  gas: 'Light from gases',
};

export interface Note {
  kind: 'try' | 'guess' | 'work' | 'argue';
  ages: [number, number];
  minutes: number;
  pupil: string;
  teacher: string;
  kit?: string;
  view?: string;
  night?: boolean;
  source?: Source;
}

export interface Lesson {
  topic: keyof typeof topics;
  link: string;
  notes: Note[];
}

export const lessons: Record<string, Lesson> = { ...early, ...late };

export function classSources(id: string): Source[] {
  return lessons[id]?.notes.flatMap(n => n.source ? [n.source] : []) ?? [];
}
