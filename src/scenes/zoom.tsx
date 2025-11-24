import {makeScene2D, Rect, Circle, Line, Txt, Node} from '@motion-canvas/2d';
import {createRef, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Camera container - everything goes in here
  const camera = createRef<Node>();
  
  // Close-up scene refs
  const caseSystem = createRef<Rect>();
  const event = createRef<Circle>();
  const events = [...Array(5)].map(() => createRef<Circle>());
  const cases = [...Array(6)].map(() => createRef<Rect>());
  
  // Domain-level refs (hidden initially)
  const orderDomain = createRef<Rect>();
  const inventoryDomain = createRef<Rect>();
  const shippingDomain = createRef<Rect>();
  const domainConnections = [...Array(3)].map(() => createRef<Line>());

  view.add(
    <Node ref={camera}>
      {/* CLOSE-UP SCENE: Case System */}
      <Rect
        ref={caseSystem}
        x={-400}
        width={300}
        height={300}
        fill="#444"
        stroke="#ff0000"
        lineWidth={4}
        radius={8}
      >
        <Txt text="Case System" y={-120} fill="#fff" fontSize={28} />
      </Rect>

      {/* Single event (red dot) */}
      <Circle
        ref={event}
        x={-100}
        size={30}
        fill="#ff0000"
      />

      {/* Multiple events after split (initially hidden) */}
      {events.map((ref, i) => (
        <Circle
          key={`event-${i}`}
          ref={ref}
          x={100 + (i % 2) * 80}
          y={-40 + Math.floor(i / 2) * 40}
          size={24}
          fill="#ff0000"
          opacity={0}
        />
      ))}

      {/* Cases (hexagons represented as rects, initially hidden) */}
      {cases.map((ref, i) => (
        <Rect
          key={`case-${i}`}
          ref={ref}
          x={400 + (i % 2) * 120}
          y={-100 + Math.floor(i / 3) * 100}
          width={80}
          height={80}
          fill="#666"
          stroke="#888"
          lineWidth={2}
          radius={40}
          opacity={0}
        />
      ))}

      {/* DOMAIN-LEVEL SCENE (hidden initially, scaled up) */}
      <Rect
        ref={orderDomain}
        x={-600}
        y={400}
        width={400}
        height={300}
        fill="#2a4a7f"
        stroke="#4a7fbf"
        lineWidth={3}
        radius={12}
        opacity={0}
        scale={3}
      >
        <Txt text="Order Domain" fill="#fff" fontSize={32} />
      </Rect>

      <Rect
        ref={inventoryDomain}
        x={0}
        y={400}
        width={400}
        height={300}
        fill="#2a6b4a"
        stroke="#4a9b7a"
        lineWidth={3}
        radius={12}
        opacity={0}
        scale={3}
      >
        <Txt text="Inventory Domain" fill="#fff" fontSize={32} />
      </Rect>

      <Rect
        ref={shippingDomain}
        x={600}
        y={400}
        width={400}
        height={300}
        fill="#7f4a2a"
        stroke="#bf7a4a"
        lineWidth={3}
        radius={12}
        opacity={0}
        scale={3}
      >
        <Txt text="Shipping Domain" fill="#fff" fontSize={32} />
      </Rect>

      {/* Domain connections (arrows between domains) */}
      {domainConnections.map((ref, i) => (
        <Line
          key={`connection-${i}`}
          ref={ref}
          points={() => [
            {x: -400, y: 400},
            {x: -200, y: 400},
          ]}
          stroke="#ffaa00"
          lineWidth={4}
          endArrow
          opacity={0}
        />
      ))}
    </Node>
  );

  // === ANIMATION SEQUENCE ===

  // 1. Show single event entering case system
  yield* event().position([-250, 0], 1);
  yield* waitFor(0.5);

  // 2. Event splits into multiple events
  yield* all(
    event().opacity(0, 0.3),
    ...events.map((ref, i) => 
      all(
        ref().opacity(1, 0.5),
        ref().scale(0).scale(1, 0.5)
      )
    )
  );
  yield* waitFor(0.5);

  // 3. Events propagate to cases
  yield* all(
    ...events.map(ref => ref().position.x(ref().position.x() + 200, 1)),
    ...cases.map((ref, i) => 
      all(
        ref().opacity(1, 0.8),
        ref().scale(0).scale(1, 0.5)
      )
    )
  );
  yield* waitFor(1);

  // 4. THE BIG TRANSITION - Zoom out to reveal domain architecture
  yield* all(
    // Zoom and reposition camera
    camera().scale(0.25, 2.5),
    camera().position([0, -300], 2.5)
  );
  
  // Halfway through, start revealing domains
  yield* waitFor(1.2);
  yield* orderDomain().opacity(1, 1);
  yield* orderDomain().scale(1, 1);
  yield* waitFor(0.2);
  yield* inventoryDomain().opacity(1, 1);
  yield* inventoryDomain().scale(1, 1);
  yield* waitFor(0.2);
  yield* shippingDomain().opacity(1, 1);
  yield* shippingDomain().scale(1, 1);

  yield* waitFor(0.5);

  // 5. Show connections between domains
  const connectionPositions = [
    [{x: -400, y: 400}, {x: -200, y: 400}], // Order → Inventory
    [{x: 200, y: 400}, {x: 400, y: 400}],    // Inventory → Shipping
    [{x: -600, y: 550}, {x: 0, y: 550}],     // Order → Inventory (lower)
  ];
  
  yield* all(
    ...domainConnections.map((ref, i) => {
      ref().points(() => connectionPositions[i]);
      return all(
        ref().opacity(1, 0.8),
        ref().end(0, 0).to(1, 0.8)
      );
    })
  );

  yield* waitFor(2);
});