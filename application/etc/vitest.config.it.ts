
import {defineConfig} from "vitest/config";

export default defineConfig ({
  oxc: {decorator: {legacy: true, emitDecoratorMetadata: true}},
  resolve: {tsconfigPaths: true},
  test: {
    globals: true,
    root: `.`,
    include: [`tst/**/*.it.ts`, `tst/**/*.nt.ts`],
    fileParallelism: false,
    slowTestThreshold: 500
  },
  server: {
    watch: {usePolling: true}
  }
});
