
import {defineConfig} from "vitest/config";

export default defineConfig ({
  oxc: {decorator: {legacy: true, emitDecoratorMetadata: true}},
  resolve: {tsconfigPaths: true},
  test: {
    globals: true,
    root: `.`,
    include: [`tst/**/*.ut.ts`]
  },
  server: {
    watch: {usePolling: true}
  }
});
