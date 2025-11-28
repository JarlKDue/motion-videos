import {makeScene2D, Camera, Line, Circle, Rect} from '@motion-canvas/2d';
import {createRef, linear, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  const camera = createRef<Camera>();
  const path = createRef<Line>();

  // Add background
  view.add(<Rect size={view.size()} fill={'#2b2b2b'} />);

  view.add(
    <Camera ref={camera}>
      <Line
        ref={path}
        lineWidth={6}
        stroke={'lightseagreen'}
        opacity={0}
        points={() => [
          {x: -1500, y: 0},
          {x: -1000, y: 0},
          {x: 1000, y: 0},
          {x: 1500, y: 0},
        ]}
      />
      <Circle size={100} fill={'lightseagreen'} x={-1000} y={0} />
      <Circle size={100} fill={'hotpink'} x={1000} y={0} />
    </Camera>
  );

  yield* waitFor(0.5);
  yield* camera().followCurve(path(), 5, linear);
  yield* waitFor(0.5);
});