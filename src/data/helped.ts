import type { UiKey } from '../i18n/en';

/**
 * Those outside the museum who read a label and made it better, thanked on the About page under Corrections, oldest
 * first. To add one, write its sentence in src/i18n/en.ts as `about.helped.N`, with {a}their name{/a}, and its line here.
 */
export const helped: { key: UiKey; url: string }[] = [
  { key: 'about.helped.1', url: 'https://museum.itmo.ru/' },
];
