# Next: seven ways to move

A demo to choose from, not a part of the museum. Nothing in the museum links to it, and the museum's own build does not contain it.
It opens the museum's own hall and takes hold of the visitor (`movement.ts`), of the blocks (`blocks.ts`) or of the picture.

```sh
npm ci && npm run i18n
npx vite -c demo/next-movement/vite.config.ts         # local
npx vite build -c demo/next-movement/vite.config.ts   # into demo/next-movement/dist
```

A link keeps the idea, the seconds and the piece: `#1-0.6-nixie-tube`, or `#1-0.6-far-nixie-tube` with far steps as a dissolve.
In the console, `demo.measure()` works out the numbers of the idea in use over all 69 steps, from the movement itself and with nothing drawn.
