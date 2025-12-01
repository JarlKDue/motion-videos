import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Line, Rect} from '@motion-canvas/2d/lib/components';
import {createRef, createSignal, all, waitFor, usePlayback, spawn, linear, Vector2} from '@motion-canvas/core';

interface PipelineConfig {
  path: Vector2[];
  pulseCount?: number;
  duration?: number;
  eventSize?: number;
  pipelineColor?: string;
  eventColor?: string;
  pulseColor?: string;
}

export function* createPipeline(
  view: any,
  config: PipelineConfig,
) {
  const {
    path,
    pulseCount = 5,
    duration = 3,
    eventSize = 40,
    pipelineColor = '#313244',
    eventColor = '#89b4fa',
    pulseColor = '#b4befe',
  } = config;

  const pipeline = createRef<Line>();
  const event = createRef<Circle>();
  const pulse = createRef<Circle>();

  let totalLength = 0;
  const segmentLengths: number[] = [];
  for (let i = 1; i < path.length; i++) {
    const len = path[i].sub(path[i - 1]).magnitude;
    segmentLengths.push(len);
    totalLength += len;
  }

  const triggerProgress: number[] = [];
  for (let i = 1; i <= pulseCount; i++) {
    triggerProgress.push(i / (pulseCount + 1));
  }

  const fired = triggerProgress.map(() => createSignal(false));
  const progress = createSignal(0);

  function getPositionAtProgress(p: number): Vector2 {
    const targetDist = p * totalLength;
    let accumulated = 0;

    for (let i = 0; i < segmentLengths.length; i++) {
      if (accumulated + segmentLengths[i] >= targetDist) {
        const segmentProgress = (targetDist - accumulated) / segmentLengths[i];
        return path[i].add(path[i + 1].sub(path[i]).scale(segmentProgress));
      }
      accumulated += segmentLengths[i];
    }
    return path[path.length - 1];
  }

  view.add(
    <Line
      ref={pipeline}
      points={path}
      stroke={pipelineColor}
      lineWidth={12}
      end={0}
    />
  );

  view.add(
    <Circle
      ref={event}
      x={() => getPositionAtProgress(progress()).x}
      y={() => getPositionAtProgress(progress()).y}
      size={eventSize}
      fill={eventColor}
      opacity={0}
    />
  );

  view.add(
    <Circle
      ref={pulse}
      x={() => getPositionAtProgress(progress()).x}
      y={() => getPositionAtProgress(progress()).y}
      size={eventSize}
      stroke={pulseColor}
      lineWidth={3}
      opacity={0}
    />
  );

  function* triggerPulse() {
    pulse().size(eventSize);
    pulse().opacity(1);
    yield* all(
      pulse().size(eventSize * 3, 0.4),
      pulse().opacity(0, 0.4),
    );
  }

  function* runOnce() {
    progress(0);
    fired.forEach(f => f(false));

    for (let i = 0; i < triggerProgress.length; i++) {
      spawn(function* () {
        while (progress() < triggerProgress[i]) {
          yield;
        }
        if (!fired[i]()) {
          fired[i](true);
          yield* triggerPulse();
        }
      }());
    }

    yield* progress(1, duration, linear);
  }

  function* runFor(seconds: number) {
    const startTime = usePlayback().time;
    
    while (usePlayback().time - startTime < seconds) {
      yield* runOnce();
      yield* waitFor(0.3);
    }
  }

  yield* pipeline().end(1, 1);
  event().opacity(1);

  return {
    runOnce,
    runFor,
    progress,
    event,
    pulse,
    pipeline,
  };
}

export default makeScene2D(function* (view) {
  const base = '#1e1e2e';

  view.add(
    <Rect width={1920} height={1080} fill={base} />
  );

  const simplePipeline = yield* createPipeline(view, {
    path: [new Vector2(-600, 0), new Vector2(600, 0)],
    pulseCount: 5,
    duration: 3,
  });

  yield* simplePipeline.runFor(15);
});