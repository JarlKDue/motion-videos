import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Line, Rect} from '@motion-canvas/2d/lib/components';
import {createRef, createSignal, all, waitFor, usePlayback, spawn} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const base = '#1e1e2e';
  const surface0 = '#313244';
  const surface1 = '#45475a';
  const blue = '#89b4fa';
  const lavender = '#b4befe';

  const pipeline = createRef<Line>();
  const event = createRef<Circle>();

  const triggerPoints = [-300, 0, 300];
  const pulseRefs: Circle[] = [];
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

  for (let i = 0; i < triggerPoints.length; i++) {
    const x = triggerPoints[i];
    
    view.add(
      <Circle x={x} y={0} size={20} fill={surface1} />
    );

    const pulseRef = createRef<Circle>();
    view.add(
      <Circle
        ref={pulseRef}
        x={x}
        y={0}
        size={20}
        stroke={lavender}
        lineWidth={3}
        opacity={0}
      />
    );
    pulseRefs.push(pulseRef());
  }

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

  yield* pipeline().end(1, 1);
  event().opacity(1);

  function* triggerPulse(pulse: Circle) {
    pulse.opacity(1);
    pulse.size(20);
    yield* all(
      pulse.size(80, 0.4),
      pulse.opacity(0, 0.4),
    );
  }

  const playback = usePlayback();

  while (playback.time < 15) {
    event().x(-600);
    
    // Reset fired states
    fired.forEach(f => f(false));

    // Spawn watchers for each trigger point
    for (let i = 0; i < triggerPoints.length; i++) {
      spawn(function* () {
        // Wait until event crosses this point
        while (event().x() < triggerPoints[i]) {
          yield;
        }
        if (!fired[i]()) {
          fired[i](true);
          yield* triggerPulse(pulseRefs[i]);
        }
      }());
    }

    yield* event().x(600, 3);
    yield* waitFor(0.3);
  }
});