import {makeScene2D} from '@motion-canvas/2d';
import {Rect} from '@motion-canvas/2d/lib/components';
import {Vector2} from '@motion-canvas/core';
import {createPipeline} from './pulsing-event';

export default makeScene2D(function* (view) {
  const base = '#1e1e2e';

  view.add(
    <Rect width={1920} height={1080} fill={base} />
  );

  const myPipeline = yield* createPipeline(view, {
    path: [
      new Vector2(-500, -100),
      new Vector2(0, -100),
      new Vector2(0, 100),
      new Vector2(500, 100),
    ],
    pulseCount: 4,
    duration: 4,
  });

  // Run for 15 seconds
  yield* myPipeline.runFor(15);
});