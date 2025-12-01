import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';

const project = process.env.MC_PROJECT || "./src/choreograpy-project.ts";

export default defineConfig({
  plugins: [
    motionCanvas({
      project: [project],
    }),
  ],
});
