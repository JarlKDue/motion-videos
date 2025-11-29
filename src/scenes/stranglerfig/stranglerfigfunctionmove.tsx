import {Rect, Txt, Line, Circle, Code, makeScene2D, Node} from '@motion-canvas/2d';
import {createRef, all, waitFor, Vector2} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add Catppuccin Mocha background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  // Camera container for zooming
  const camera = createRef<Node>();

  // Catppuccin colors
  const catppuccinColors = {
    background: '#1e1e2e',
    surface0: '#313244',
    surface1: '#45475a',
    text: '#cdd6f4',
    blue: '#89b4fa',
    red: '#f38ba8',
    green: '#a6e3a1',
    yellow: '#f9e2af',
    mauve: '#cba6f7',
    teal: '#94e2d5',
    peach: '#fab387',
    pink: '#f5c2e7',
  };

  // Text refs
  const titleText = createRef<Code>();
  const translationLayerText = createRef<Code>();

  // Monolith section (left side)
  const monolithContainer = createRef<Rect>();
  const monolithLabel = createRef<Txt>();
  const oldFunction = createRef<Circle>();
  const oldFunctionLabel = createRef<Txt>();
  const oldEndpoint = createRef<Rect>();
  const oldEndpointLabel = createRef<Txt>();
  const endpointToFunctionLine = createRef<Line>();

  // New service section (right side)
  const newServiceContainer = createRef<Rect>();
  const newServiceLabel = createRef<Txt>();
  const newEndpoint = createRef<Rect>();
  const newEndpointLabel = createRef<Txt>();
  const newFunction = createRef<Circle>();
  const newFunctionLabel = createRef<Txt>();
  const newEndpointToFunctionLine = createRef<Line>();

  // Connection line from old function to new endpoint
  const migrationLine = createRef<Line>();

  // Function being moved (will animate from old to new)
  const movingFunction = createRef<Circle>();
  const movingFunctionLabel = createRef<Txt>();

  view.add(
    <Node ref={camera}>
      {/* Title Text */}
      <Code
        ref={titleText}
        code=""
        fontSize={32}
        fontFamily={'JetBrains Mono, monospace'}
        x={-200}
        y={-400}
        opacity={0}
        offsetY={-1}
      />

      {/* Translation Layer Text */}
      <Code
        ref={translationLayerText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-200}
        y={350}
        opacity={0}
        offsetY={1}
      />

      {/* Monolith Container */}
      <Rect
        ref={monolithContainer}
        width={300}
        height={500}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.surface1}
        lineWidth={4}
        radius={20}
        x={-600}
        y={0}
        opacity={0}
      />
      <Txt
        ref={monolithLabel}
        text="Monolith"
        fontSize={24}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={-600}
        y={-280}
        textAlign={'center'}
        opacity={0}
      />

      {/* Old Endpoint */}
      <Rect
        ref={oldEndpoint}
        width={120}
        height={50}
        fill={catppuccinColors.surface1}
        stroke={catppuccinColors.mauve}
        lineWidth={2}
        radius={8}
        x={-600}
        y={-200}
        opacity={0}
      />
      <Txt
        ref={oldEndpointLabel}
        text="getOrder"
        fontSize={16}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={-600}
        y={-200}
        textAlign={'center'}
        opacity={0}
      />

      {/* Old Function */}
      <Circle
        ref={oldFunction}
        size={60}
        fill={catppuccinColors.surface1}
        stroke={catppuccinColors.red}
        lineWidth={3}
        x={-600}
        y={100}
        opacity={0}
      />
      <Txt
        ref={oldFunctionLabel}
        text="getOrder"
        fontSize={14}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={-600}
        y={100}
        textAlign={'center'}
        opacity={0}
      />

      {/* Line from endpoint to function */}
      <Line
        ref={endpointToFunctionLine}
        points={() => [
          {x: -600, y: -200 + 25}, // Bottom of endpoint
          {x: -600, y: 100 - 30}, // Top of function
        ]}
        stroke={catppuccinColors.mauve}
        lineWidth={2}
        opacity={0}
      />

      {/* New Service Container */}
      <Rect
        ref={newServiceContainer}
        width={300}
        height={500}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.red}
        lineWidth={4}
        radius={20}
        x={200}
        y={0}
        opacity={0}
      />
      <Txt
        ref={newServiceLabel}
        text="Order Service"
        fontSize={24}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={200}
        y={-280}
        textAlign={'center'}
        opacity={0}
      />

      {/* New Endpoint */}
      <Rect
        ref={newEndpoint}
        width={120}
        height={50}
        fill={catppuccinColors.surface1}
        stroke={catppuccinColors.mauve}
        lineWidth={2}
        radius={8}
        x={200}
        y={-200}
        opacity={0}
      />
      <Txt
        ref={newEndpointLabel}
        text="getOrder"
        fontSize={16}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={200}
        y={-200}
        textAlign={'center'}
        opacity={0}
      />

      {/* New Function */}
      <Circle
        ref={newFunction}
        size={60}
        fill={catppuccinColors.surface1}
        stroke={catppuccinColors.red}
        lineWidth={3}
        x={200}
        y={100}
        opacity={0}
      />
      <Txt
        ref={newFunctionLabel}
        text="getOrder"
        fontSize={14}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={200}
        y={100}
        textAlign={'center'}
        opacity={0}
      />

      {/* Line from new endpoint to new function */}
      <Line
        ref={newEndpointToFunctionLine}
        points={() => [
          {x: 200, y: -200 + 25}, // Bottom of endpoint
          {x: 200, y: 100 - 30}, // Top of function
        ]}
        stroke={catppuccinColors.mauve}
        lineWidth={2}
        opacity={0}
      />

      {/* Migration line from old function to new endpoint */}
      <Line
        ref={migrationLine}
        points={() => [
          {x: -600, y: 100}, // Old function
          {x: 200, y: -200 + 25}, // New endpoint (bottom)
        ]}
        stroke={catppuccinColors.red}
        lineWidth={3}
        opacity={0}
        lineDash={[10, 5]}
      />

      {/* Moving function (will animate from old to new position) */}
      <Circle
        ref={movingFunction}
        size={60}
        fill={catppuccinColors.red}
        stroke={catppuccinColors.red}
        lineWidth={3}
        x={-600}
        y={100}
        opacity={0}
      />
      <Txt
        ref={movingFunctionLabel}
        text="getOrder"
        fontSize={14}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={-600}
        y={100}
        textAlign={'center'}
        opacity={0}
      />
    </Node>
  );

  // Animation sequence
  // 1. Show title
  yield* titleText().opacity(1, 0.3);
  yield* titleText().code("Updating Move", 0.8);
  yield* waitFor(1);

  // 2. Show monolith
  yield* all(
    monolithContainer().opacity(1, 0.5),
    monolithLabel().opacity(1, 0.5),
  );
  yield* waitFor(0.5);

  // 3. Show old endpoint and function
  yield* all(
    oldEndpoint().opacity(1, 0.4),
    oldEndpointLabel().opacity(1, 0.4),
    oldFunction().opacity(1, 0.4),
    oldFunctionLabel().opacity(1, 0.4),
    endpointToFunctionLine().opacity(1, 0.4),
  );
  yield* waitFor(1);

  // 4. Show new service
  yield* all(
    newServiceContainer().opacity(1, 0.5),
    newServiceLabel().opacity(1, 0.5),
  );
  yield* waitFor(0.5);

  // 5. Show new endpoint (with updated API name)
  yield* all(
    newEndpoint().opacity(1, 0.4),
    newEndpointLabel().opacity(1, 0.4),
  );
  // Show the new endpoint has a different/updated name
  yield* newEndpointLabel().text("getOrderV2", 0.4);
  yield* waitFor(0.5);

  // 6. Show migration line
  yield* migrationLine().opacity(1, 0.4);
  yield* waitFor(0.5);

  // 7. Show moving function and animate it along the migration line
  yield* all(
    movingFunction().opacity(1, 0.2),
    movingFunctionLabel().opacity(1, 0.2),
  );
  
  // Animate function moving from old position to new position
  // During the move, update the function label to show API change
  yield* all(
    movingFunction().position([-600, 100], 0).to([200, -175], 1.5),
    movingFunctionLabel().position([-600, 100], 0).to([200, -175], 1.5),
  );
  
  // Update the function label mid-move to show API change
  yield* waitFor(0.7); // Wait until about halfway
  yield* movingFunctionLabel().text("getOrderV2", 0.3); // Change the label during move
  yield* waitFor(0.5);
  yield* waitFor(0.3);

  // 8. Fade out moving function and show new function in place (with updated name)
  yield* all(
    movingFunction().opacity(0, 0.3),
    movingFunctionLabel().opacity(0, 0.3),
    newFunction().opacity(1, 0.4),
    newFunctionLabel().opacity(1, 0.4),
    newEndpointToFunctionLine().opacity(1, 0.4),
  );
  // Set the new function label to the updated name
  yield* newFunctionLabel().text("getOrderV2", 0.1);
  yield* waitFor(0.5);

  // 9. Show that old function remains as translation layer
  yield* translationLayerText().opacity(1, 0.3);
  const translationTextContent = `When migrating, the old function remains
and becomes a translation layer,
or in DDD terms, an anti-corruption layer`;
  yield* translationLayerText().code(translationTextContent, 0.8);
  yield* waitFor(1);

  // 10. Highlight the old function to show it remains active
  yield* all(
    oldFunction().stroke(catppuccinColors.yellow, 0.4),
    oldFunction().lineWidth(5, 0.4),
    oldFunctionLabel().fill(catppuccinColors.yellow, 0.4),
  );
  yield* waitFor(1);
});

