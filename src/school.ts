import { en } from './i18n/en';
import { langNow, said, t } from './i18n';
import { classVisit, nameNow } from './place';
import type { Words } from './classroom';

/**
 * A classroom visit. An ordinary visit loads nothing of it. The teachers' page, a class link and a pupil's page do,
 * and from then on the words of an object have the class prompts under them.
 */
export let trial = classVisit() || nameNow().startsWith('pupil-') || new URLSearchParams(location.search).has('pupil');
export let classroom: typeof import('./classroom') | undefined;
export const noSchool = (): void => { trial = false; };
export const school = (): Words => ({ trial, ...said, ui: t, pre: langNow().code === 'en' ? '' : langNow().code + '/' });
export async function loadClassroom(): Promise<void> {
  if (!trial) return;
  try {
    const [module] = await Promise.all([import('./classroom'), import('./styles/class.css')]);
    Object.assign(en, module.classUi);
    classroom = module;
  } catch { /* the static teacher page and handouts also work without scripts */ }
}
