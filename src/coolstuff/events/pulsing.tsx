import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Line, Rect} from '@motion-canvas/2d/lib/components';
import {createRef, createSignal, all, waitFor, usePlayback, spawn, linear} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const base = '#1e1e2e';
  const surface0 = '#313244';
  const blue = '#89b4fa';
  const lavender = '#b4befe';

  const pipeline = createRef<Line>();
  const event = createRef<Circle>();
  const pulse = createRef<Circle>();

  // Evenly spread: -400, -200, 0, 200, 400
  const triggerPoints = [-400, -200, 0, 200, 400];
  const fired = triggerPoints.map(() => createSignal(false));

  view.add(
    <Rect width={1920} height={1080} fill={base} />
  );

  view.add(
    <Line
      ref={pipeline}
      points={[[-600, 0], [600, 0]]}
      stroke={surface0}
      lineWidth={12}
      end={0}
    />
  );

  view.add(
    <Circle
      ref={event}
      x={-600}
      y={0}
      size={40}
      fill={blue}
      opacity={0}
    />
  );

  view.add(
    <Circle
      ref={pulse}
      x={() => event().x()}
      y={0}
      size={40}
      stroke={lavender}
      lineWidth={3}
      opacity={0}
    />
  );

  yield* pipeline().end(1, 1);
  event().opacity(1);

  function* triggerPulse() {
    pulse().size(40);
    pulse().opacity(1);
    yield* all(
      pulse().size(120, 0.4),
      pulse().opacity(0, 0.4),
    );
  }

  const playback = usePlayback();

  while (playback.time < 15) {
    event().x(-600);
    fired.forEach(f => f(false));

    for (let i = 0; i < triggerPoints.length; i++) {
      spawn(function* () {
        while (event().x() < triggerPoints[i]) {
          yield;
        }
        if (!fired[i]()) {
          fired[i](true);
          yield* triggerPulse();
        }
      }());
    }

    yield* event().x(600, 3, linear);
    yield* waitFor(0.3);
  }
});