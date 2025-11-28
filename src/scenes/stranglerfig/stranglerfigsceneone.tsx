import {Rect, Txt, Line, Circle, makeScene2D} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add Catppuccin Mocha background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  // External Services (top)
  const externalServiceA = createRef<Rect>();
  const externalServiceALabel = createRef<Txt>();
  const externalServiceB = createRef<Rect>();
  const externalServiceBLabel = createRef<Txt>();
  const externalServiceC = createRef<Rect>();
  const externalServiceCLabel = createRef<Txt>();

  // Monolithic Service Container
  const monolithicService = createRef<Rect>();
  const monolithicLabel = createRef<Txt>();

  // API Endpoints (top row within monolith)
  const apiEndpoints = [
    'getOrder',
    'updateOrder',
    'addOrder',
    'getPayment',
    'deletePayment',
    'monitorData',
    'getPrices',
  ];
  const apiEndpointRefs = Array.from({length: apiEndpoints.length}, () => createRef<Rect>());
  const apiEndpointLabelRefs = Array.from({length: apiEndpoints.length}, () => createRef<Txt>());

  // Internal function circles (standins for functions)
  const numFunctions = 7;
  const functionCircleRefs = Array.from({length: numFunctions}, () => createRef<Circle>());

  // Lines from API endpoints to function circles
  const endpointToFunctionLines = Array.from({length: apiEndpoints.length}, () => createRef<Line>());

  // Connection lines from external services to API endpoints
  // External Service A → getOrder (index 0)
  const lineAtoGetOrder = createRef<Line>();
  // External Service B → updateOrder (index 1)
  const lineBtoUpdateOrder = createRef<Line>();
  // External Service C → getPayment (index 3)
  const lineCtoGetPayment = createRef<Line>();

  // Catppuccin colors
  const catppuccinColors = {
    background: '#1e1e2e',
    surface0: '#313244',
    surface1: '#45475a',
    text: '#cdd6f4',
    blue: '#89b4fa',
    green: '#a6e3a1',
    peach: '#fab387',
    mauve: '#cba6f7',
    pink: '#f5c2e7',
    red: '#f38ba8',
    yellow: '#f9e2af',
    teal: '#94e2d5',
  };

  // Positioning
  const externalServiceY = -280;
  const externalServiceWidth = 240;
  const externalServiceHeight = 120;
  const externalServiceSpacing = 320;

  const monolithY = 80;
  const monolithWidth = 1200;
  const monolithHeight = 400;
  const monolithLeft = -monolithWidth / 2;
  const monolithRight = monolithWidth / 2;
  const monolithTop = monolithY - monolithHeight / 2;
  const monolithBottom = monolithY + monolithHeight / 2;

  // API endpoints positions (top row within monolith)
  const apiSpacing = 160;
  const apiStartX = -(apiEndpoints.length - 1) * apiSpacing / 2;
  const apiY = monolithTop + 50;
  const apiWidth = 130;
  const apiHeight = 50;

  // Function circles positions (bottom row within monolith)
  const functionSpacing = 160;
  const functionStartX = -(numFunctions - 1) * functionSpacing / 2;
  const functionY = monolithBottom - 80;
  const functionSize = 50;


  view.add(
    <>
      {/* External Service A */}
      <Rect
        ref={externalServiceA}
        width={externalServiceWidth}
        height={externalServiceHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.blue}
        lineWidth={3}
        radius={12}
        x={-externalServiceSpacing}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceALabel}
        text="External Service A"
        fontSize={20}
        fill={catppuccinColors.blue}
        fontFamily={'JetBrains Mono, monospace'}
        x={-externalServiceSpacing}
        y={externalServiceY}
        textAlign={'center'}
        opacity={0}
      />

      {/* External Service B */}
      <Rect
        ref={externalServiceB}
        width={externalServiceWidth}
        height={externalServiceHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.green}
        lineWidth={3}
        radius={12}
        x={0}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceBLabel}
        text="External Service B"
        fontSize={20}
        fill={catppuccinColors.green}
        fontFamily={'JetBrains Mono, monospace'}
        x={0}
        y={externalServiceY}
        textAlign={'center'}
        opacity={0}
      />

      {/* External Service C */}
      <Rect
        ref={externalServiceC}
        width={externalServiceWidth}
        height={externalServiceHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.peach}
        lineWidth={3}
        radius={12}
        x={externalServiceSpacing}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceCLabel}
        text="External Service C"
        fontSize={20}
        fill={catppuccinColors.peach}
        fontFamily={'JetBrains Mono, monospace'}
        x={externalServiceSpacing}
        y={externalServiceY}
        textAlign={'center'}
        opacity={0}
      />

      {/* Monolithic Service Container */}
      <Rect
        ref={monolithicService}
        width={monolithWidth}
        height={monolithHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.surface1}
        lineWidth={4}
        radius={20}
        x={0}
        y={monolithY}
        opacity={0}
      />
      <Txt
        ref={monolithicLabel}
        text="Monolithic Service"
        fontSize={28}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={0}
        y={monolithBottom + 40}
        textAlign={'center'}
        opacity={0}
      />

      {/* API Endpoints */}
      {apiEndpoints.map((endpoint, i) => {
        const x = apiStartX + i * apiSpacing;
        return (
          <Rect
            key={`api-${i}`}
            ref={apiEndpointRefs[i]}
            width={apiWidth}
            height={apiHeight}
            fill={catppuccinColors.surface1}
            stroke={catppuccinColors.mauve}
            lineWidth={2}
            radius={8}
            x={x}
            y={apiY}
            opacity={0}
          />
        );
      })}
      {apiEndpoints.map((endpoint, i) => {
        const x = apiStartX + i * apiSpacing;
        return (
          <Txt
            key={`api-label-${i}`}
            ref={apiEndpointLabelRefs[i]}
            text={endpoint}
            fontSize={14}
            fill={catppuccinColors.text}
            fontFamily={'JetBrains Mono, monospace'}
            x={x}
            y={apiY}
            textAlign={'center'}
            opacity={0}
          />
        );
      })}

      {/* Function Circles */}
      {Array.from({length: numFunctions}).map((_, i) => {
        const x = functionStartX + i * functionSpacing;
        return (
          <Circle
            key={`function-${i}`}
            ref={functionCircleRefs[i]}
            size={functionSize}
            fill={catppuccinColors.surface1}
            stroke={catppuccinColors.teal}
            lineWidth={2}
            x={x}
            y={functionY}
            opacity={0}
          />
        );
      })}

      {/* Lines from API endpoints to function circles */}
      {apiEndpoints.map((_, i) => {
        const endpointX = apiStartX + i * apiSpacing;
        const functionX = functionStartX + i * functionSpacing;
        return (
          <Line
            key={`endpoint-to-function-${i}`}
            ref={endpointToFunctionLines[i]}
            points={() => [
              {x: endpointX, y: apiY + apiHeight / 2},
              {x: functionX, y: functionY - functionSize / 2},
            ]}
            stroke={catppuccinColors.mauve}
            lineWidth={2}
            opacity={0}
          />
        );
      })}

      {/* Connection Lines from External Services to API Endpoints */}
      {/* External Service A → getOrder (index 0) */}
      <Line
        ref={lineAtoGetOrder}
        points={() => [
          {x: -externalServiceSpacing, y: externalServiceY + externalServiceHeight / 2},
          {x: apiStartX + 0 * apiSpacing, y: apiY - apiHeight / 2},
        ]}
        stroke={catppuccinColors.blue}
        lineWidth={2}
        opacity={0}
      />

      {/* External Service B → updateOrder (index 1) */}
      <Line
        ref={lineBtoUpdateOrder}
        points={() => [
          {x: 0, y: externalServiceY + externalServiceHeight / 2},
          {x: apiStartX + 1 * apiSpacing, y: apiY - apiHeight / 2},
        ]}
        stroke={catppuccinColors.green}
        lineWidth={2}
        opacity={0}
      />

      {/* External Service C → getPayment (index 3) */}
      <Line
        ref={lineCtoGetPayment}
        points={() => [
          {x: externalServiceSpacing, y: externalServiceY + externalServiceHeight / 2},
          {x: apiStartX + 3 * apiSpacing, y: apiY - apiHeight / 2},
        ]}
        stroke={catppuccinColors.peach}
        lineWidth={2}
        opacity={0}
      />
    </>,
  );

  // Animation sequence
  // 1. Show title
  yield* monolithicLabel().opacity(1, 0.5);
  yield* waitFor(0.3);

  // 2. Show monolithic service container
  yield* monolithicService().opacity(1, 0.6);
  yield* waitFor(0.3);

  // 3. Show API endpoints
  yield* all(
    ...apiEndpointRefs.map(ref => ref().opacity(1, 0.4)),
    ...apiEndpointLabelRefs.map(ref => ref().opacity(1, 0.4)),
  );
  yield* waitFor(0.3);

  // 3.5. Show function circles
  yield* all(
    ...functionCircleRefs.map(ref => ref().opacity(1, 0.4)),
  );
  yield* waitFor(0.2);

  // 3.6. Show lines from endpoints to functions
  yield* all(
    ...endpointToFunctionLines.map(ref => ref().opacity(1, 0.4)),
  );
  yield* waitFor(0.3);

  // 4. Show external services
  yield* all(
    externalServiceA().opacity(1, 0.5),
    externalServiceALabel().opacity(1, 0.5),
    externalServiceB().opacity(1, 0.5),
    externalServiceBLabel().opacity(1, 0.5),
    externalServiceC().opacity(1, 0.5),
    externalServiceCLabel().opacity(1, 0.5),
  );
  yield* waitFor(0.4);

  // 5. Show connection lines from external services to API endpoints
  yield* all(
    lineAtoGetOrder().opacity(1, 0.4),
    lineBtoUpdateOrder().opacity(1, 0.4),
    lineCtoGetPayment().opacity(1, 0.4),
  );

  yield* waitFor(1.5);
});
