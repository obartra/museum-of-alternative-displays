/** Written by the build from `src/three/models/index.ts`: for each piece, how to fetch the file that holds its maker. See `apart` in vite.config.ts. */
declare module 'virtual:models' {
  export const files: Record<string, () => Promise<() => import('./three/kit').Built>>;
}
