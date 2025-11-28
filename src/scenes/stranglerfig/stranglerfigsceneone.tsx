import {Rect, Txt, Line, Circle, Code, makeScene2D} from '@motion-canvas/2d';
import {createRef, all, waitFor, Vector2} from '@motion-canvas/core';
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

  // Invisible paths for request dots to follow
  const pathA = createRef<Line>();
  const pathB = createRef<Line>();
  const pathC = createRef<Line>();

  // Connection lines from external services to API endpoints
  // External Service A → getOrder (index 0)
  const lineAtoGetOrder = createRef<Line>();
  // External Service B → updateOrder (index 1)
  const lineBtoUpdateOrder = createRef<Line>();
  // External Service C → getPayment (index 3)
  const lineCtoGetPayment = createRef<Line>();

  // Request dots (animated) - 3 dots per service
  const requestDotsA = Array.from({length: 3}, () => createRef<Circle>());
  const requestDotsB = Array.from({length: 3}, () => createRef<Circle>());
  const requestDotsC = Array.from({length: 3}, () => createRef<Circle>());

  // Text on the left
  const introText = createRef<Code>();
  const domainText = createRef<Code>();
  const orderDomainText = createRef<Code>();
  const paymentDomainText = createRef<Code>();
  const focusText = createRef<Code>();
  const selectFunctionText = createRef<Code>();
  const createOrderServiceText = createRef<Code>();

  // New Order Service (to the right of monolith)
  const orderService = createRef<Rect>();
  const orderServiceLabel = createRef<Txt>();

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
  const rightOffset = 300; // Move everything to the right to make space for text on the left
  const externalServiceY = -280;
  const externalServiceWidth = 240;
  const externalServiceHeight = 120;
  const externalServiceSpacing = 320;

  const monolithY = 80;
  const monolithWidth = 1200;
  const monolithHeight = 400;
  const monolithLeft = -monolithWidth / 2 + rightOffset;
  const monolithRight = monolithWidth / 2 + rightOffset;
  const monolithTop = monolithY - monolithHeight / 2;
  const monolithBottom = monolithY + monolithHeight / 2;

  // API endpoints positions (top row within monolith)
  const apiSpacing = 160;
  const apiStartX = -(apiEndpoints.length - 1) * apiSpacing / 2 + rightOffset;
  const apiY = monolithTop + 50;
  const apiWidth = 130;
  const apiHeight = 50;

  // Function circles positions (bottom row within monolith)
  const functionSpacing = 160;
  const functionStartX = -(numFunctions - 1) * functionSpacing / 2 + rightOffset;
  const functionY = monolithBottom - 80;
  const functionSize = 50;


  view.add(
    <>
      {/* Intro Text */}
      <Code
        ref={introText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Domain Text */}
      <Code
        ref={domainText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Order Domain Text */}
      <Code
        ref={orderDomainText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Payment Domain Text */}
      <Code
        ref={paymentDomainText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Focus Text */}
      <Code
        ref={focusText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Select Function Text */}
      <Code
        ref={selectFunctionText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* Create Order Service Text */}
      <Code
        ref={createOrderServiceText}
        code=""
        fontSize={28}
        fontFamily={'JetBrains Mono, monospace'}
        x={-800}
        y={-300}
        opacity={0}
        offsetX={-1}
      />

      {/* New Order Service (to the left of monolith) */}
      <Rect
        ref={orderService}
        width={monolithWidth * 0.4}
        height={monolithHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.red}
        lineWidth={3}
        radius={15}
        x={rightOffset - monolithWidth * 0.4 - 450}
        y={monolithY}
        opacity={0}
      />
      <Txt
        ref={orderServiceLabel}
        text="Order Service"
        fontSize={32}
        fill={catppuccinColors.red}
        fontFamily={'JetBrains Mono, monospace'}
        x={rightOffset - monolithWidth * 0.4 - 450}
        y={monolithBottom + 40}
        textAlign={'center'}
        opacity={0}
      />

      {/* External Service A */}
      <Rect
        ref={externalServiceA}
        width={externalServiceWidth}
        height={externalServiceHeight}
        fill={catppuccinColors.surface0}
        stroke={catppuccinColors.blue}
        lineWidth={3}
        radius={12}
        x={-externalServiceSpacing + rightOffset}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceALabel}
        text="External Service A"
        fontSize={20}
        fill={catppuccinColors.blue}
        fontFamily={'JetBrains Mono, monospace'}
        x={-externalServiceSpacing + rightOffset}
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
        x={0 + rightOffset}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceBLabel}
        text="External Service B"
        fontSize={20}
        fill={catppuccinColors.green}
        fontFamily={'JetBrains Mono, monospace'}
        x={0 + rightOffset}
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
        x={externalServiceSpacing + rightOffset}
        y={externalServiceY}
        opacity={0}
      />
      <Txt
        ref={externalServiceCLabel}
        text="External Service C"
        fontSize={20}
        fill={catppuccinColors.peach}
        fontFamily={'JetBrains Mono, monospace'}
        x={externalServiceSpacing + rightOffset}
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
        x={0 + rightOffset}
        y={monolithY}
        opacity={0}
      />
      <Txt
        ref={monolithicLabel}
        text="Monolithic Service"
        fontSize={28}
        fill={catppuccinColors.text}
        fontFamily={'JetBrains Mono, monospace'}
        x={0 + rightOffset}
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
          {x: -externalServiceSpacing + rightOffset, y: externalServiceY + externalServiceHeight / 2},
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
          {x: 0 + rightOffset, y: externalServiceY + externalServiceHeight / 2},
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
          {x: externalServiceSpacing + rightOffset, y: externalServiceY + externalServiceHeight / 2},
          {x: apiStartX + 3 * apiSpacing, y: apiY - apiHeight / 2},
        ]}
        stroke={catppuccinColors.peach}
        lineWidth={2}
        opacity={0}
      />

      {/* Invisible paths for request dots */}
      {/* Path A: external → endpoint → function → endpoint → external */}
      <Line
        ref={pathA}
        points={() => {
          const serviceAStartX = -externalServiceSpacing + rightOffset;
          const serviceAStartY = externalServiceY + externalServiceHeight / 2;
          const serviceAEndpointX = apiStartX + 0 * apiSpacing;
          const serviceAEndpointY = apiY - apiHeight / 2;
          const serviceAFunctionX = functionStartX + 0 * functionSpacing;
          const serviceAFunctionY = functionY - functionSize / 2;
          return [
            {x: serviceAStartX, y: serviceAStartY},
            {x: serviceAEndpointX, y: serviceAEndpointY},
            {x: serviceAFunctionX, y: serviceAFunctionY},
            {x: serviceAEndpointX, y: serviceAEndpointY},
            {x: serviceAStartX, y: serviceAStartY},
          ];
        }}
        stroke={catppuccinColors.blue}
        lineWidth={1}
        opacity={0}
      />

      {/* Path B: external → endpoint → function → endpoint → external */}
      <Line
        ref={pathB}
        points={() => {
          const serviceBStartX = 0 + rightOffset;
          const serviceBStartY = externalServiceY + externalServiceHeight / 2;
          const serviceBEndpointX = apiStartX + 1 * apiSpacing;
          const serviceBEndpointY = apiY - apiHeight / 2;
          const serviceBFunctionX = functionStartX + 1 * functionSpacing;
          const serviceBFunctionY = functionY - functionSize / 2;
          return [
            {x: serviceBStartX, y: serviceBStartY},
            {x: serviceBEndpointX, y: serviceBEndpointY},
            {x: serviceBFunctionX, y: serviceBFunctionY},
            {x: serviceBEndpointX, y: serviceBEndpointY},
            {x: serviceBStartX, y: serviceBStartY},
          ];
        }}
        stroke={catppuccinColors.green}
        lineWidth={1}
        opacity={0}
      />

      {/* Path C: external → endpoint → function → endpoint → external */}
      <Line
        ref={pathC}
        points={() => {
          const serviceCStartX = externalServiceSpacing + rightOffset;
          const serviceCStartY = externalServiceY + externalServiceHeight / 2;
          const serviceCEndpointX = apiStartX + 3 * apiSpacing;
          const serviceCEndpointY = apiY - apiHeight / 2;
          const serviceCFunctionX = functionStartX + 3 * functionSpacing;
          const serviceCFunctionY = functionY - functionSize / 2;
          return [
            {x: serviceCStartX, y: serviceCStartY},
            {x: serviceCEndpointX, y: serviceCEndpointY},
            {x: serviceCFunctionX, y: serviceCFunctionY},
            {x: serviceCEndpointX, y: serviceCEndpointY},
            {x: serviceCStartX, y: serviceCStartY},
          ];
        }}
        stroke={catppuccinColors.peach}
        lineWidth={1}
        opacity={0}
      />

      {/* Request Dots - 3 per service */}
      {requestDotsA.map((dot, i) => (
        <Circle
          key={`dot-a-${i}`}
          ref={dot}
          size={16}
          fill={catppuccinColors.blue}
          x={-externalServiceSpacing + rightOffset}
          y={externalServiceY + externalServiceHeight / 2}
          opacity={0}
        />
      ))}
      {requestDotsB.map((dot, i) => (
        <Circle
          key={`dot-b-${i}`}
          ref={dot}
          size={16}
          fill={catppuccinColors.green}
          x={0 + rightOffset}
          y={externalServiceY + externalServiceHeight / 2}
          opacity={0}
        />
      ))}
      {requestDotsC.map((dot, i) => (
        <Circle
          key={`dot-c-${i}`}
          ref={dot}
          size={16}
          fill={catppuccinColors.peach}
          x={externalServiceSpacing + rightOffset}
          y={externalServiceY + externalServiceHeight / 2}
          opacity={0}
        />
      ))}
    </>,
  );

  // Animation sequence
  // 0. Show intro text with highlights
  yield* introText().opacity(1, 0.1);
  
  // Add the text with new lines - using template literals for formatting
  const introTextContent = `Consider a typical monolith,
it consists of several functions
that may not share any direct domain`;
  yield* introText().code(introTextContent, 0.8);
  yield* waitFor(1.5);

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

  // At this point, replace the intro text with new text about endpoints and external services
  const newTextContent = `It might have these endpoints,

lets add a few external services that use it`;
  
  // Replace text
  yield* introText().code(newTextContent, 0.6);
  yield* waitFor(1);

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

  // 4. Show external services (after highlighting them in text)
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
  yield* waitFor(0.5);

  // 6. Replace intro text with domain identification text
  yield* introText().opacity(0, 0.3);
  yield* domainText().opacity(1, 0.1);
  const domainTextContent = `Lets see if we can identify
the Domains
present in this Monolith`;
  yield* domainText().code(domainTextContent, 0.8);
  yield* waitFor(1.5);

  // 7. Show Order domain text and pulse order functions (indices 0, 1, 2: getOrder, updateOrder, addOrder)
  yield* domainText().opacity(0, 0.3);
  yield* orderDomainText().opacity(1, 0.1);
  yield* orderDomainText().code("We have an Order domain", 0.8);
  yield* waitFor(0.3);
  
  // Pulse and change order functions to red
  yield* all(
    functionCircleRefs[0]().scale(1.3, 0.2).to(1, 0.2),
    functionCircleRefs[0]().fill(catppuccinColors.red, 0.3),
    functionCircleRefs[1]().scale(1.3, 0.2).to(1, 0.2),
    functionCircleRefs[1]().fill(catppuccinColors.red, 0.3),
    functionCircleRefs[2]().scale(1.3, 0.2).to(1, 0.2),
    functionCircleRefs[2]().fill(catppuccinColors.red, 0.3),
  );
  yield* waitFor(1);

  // 8. Show Payment domain text and pulse payment functions (indices 3, 4: getPayment, deletePayment)
  yield* orderDomainText().opacity(0, 0.3);
  yield* paymentDomainText().opacity(1, 0.1);
  yield* paymentDomainText().code("A Payment Domain", 0.8);
  yield* waitFor(0.3);
  
  // Pulse and change payment functions to pink
  yield* all(
    functionCircleRefs[3]().scale(1.3, 0.2).to(1, 0.2),
    functionCircleRefs[3]().fill(catppuccinColors.pink, 0.3),
    functionCircleRefs[4]().scale(1.3, 0.2).to(1, 0.2),
    functionCircleRefs[4]().fill(catppuccinColors.pink, 0.3),
  );
  yield* waitFor(1);

  // 9. Show focus text
  yield* paymentDomainText().opacity(0, 0.3);
  yield* focusText().opacity(1, 0.1);
  const focusTextContent = `There are other domains,
but lets focus on these 2`;
  yield* focusText().code(focusTextContent, 0.8);
  yield* waitFor(1.5);

  // 10. Show select function text and grow getOrder function (index 0)
  yield* focusText().opacity(0, 0.3);
  yield* selectFunctionText().opacity(1, 0.1);
  const selectFunctionTextContent = `First, we select the function
we wish to extract first,
lets chose the function 'getOrder'`;
  yield* selectFunctionText().code(selectFunctionTextContent, 0.8);
  yield* waitFor(0.5);
  
  // Grow the getOrder function circle to indicate selection
  yield* functionCircleRefs[0]().scale(1.4, 0.3);
  yield* waitFor(0.5);

  // 11. Show create Order Service text and create the new service
  yield* selectFunctionText().opacity(0, 0.3);
  yield* createOrderServiceText().opacity(1, 0.1);
  const createOrderServiceTextContent = `We've decided that we have enough
Order based functions to create
a new Order Service, lets create it`;
  yield* createOrderServiceText().code(createOrderServiceTextContent, 0.8);
  yield* waitFor(1);

  // Show the new Order Service (empty, to the right of monolith)
  yield* all(
    orderService().opacity(1, 0.6),
    orderServiceLabel().opacity(1, 0.6),
  );
  yield* waitFor(1);

  // 12. Start animated request cycles
  function getPointAlongPath(points: Array<{x: number, y: number}>, progress: number): {x: number, y: number} {
    if (points.length < 2) return {x: 0, y: 0};
    
    const totalLength = points.length - 1;
    const segmentProgress = progress * totalLength;
    const segmentIndex = Math.floor(segmentProgress);
    const segmentT = segmentProgress - segmentIndex;
    
    if (segmentIndex >= points.length - 1) {
      return points[points.length - 1];
    }
    
    const p1 = points[segmentIndex];
    const p2 = points[segmentIndex + 1];
    
    return {
      x: p1.x + (p2.x - p1.x) * segmentT,
      y: p1.y + (p2.y - p1.y) * segmentT,
    };
  }

  // Helper function to animate dot along a path
  function* animateAlongPath(
    dot: typeof requestDotsA[0],
    points: Array<{x: number, y: number}>,
    duration: number,
    startProgress: number = 0,
    endProgress: number = 1
  ) {
    const steps = 60; // Number of animation steps
    const progressStep = (endProgress - startProgress) / steps;
    const timeStep = duration / steps;
    
    for (let i = 0; i <= steps; i++) {
      const progress = startProgress + progressStep * i;
      const point = getPointAlongPath(points, progress);
      yield* all(
        dot().x(point.x, timeStep),
        dot().y(point.y, timeStep),
      );
    }
  }

  // Helper function for a single dot's complete cycle
  function* dotCycle(
    dot: typeof requestDotsA[0],
    pathPoints: Array<{x: number, y: number}>,
    startColor: string,
    functionColor: string
  ) {
    // Show dot
    yield* dot().opacity(0, 0).to(1, 0.1);
    
    // External → endpoint (progress 0 to 0.25)
    yield* animateAlongPath(dot, pathPoints, 0.6, 0, 0.25);
    
    // Endpoint → function (progress 0.25 to 0.5)
    yield* animateAlongPath(dot, pathPoints, 0.5, 0.25, 0.5);
    
    // Change color when reaching function
    yield* dot().fill(functionColor, 0.1);
    
    // Function → endpoint (progress 0.5 to 0.75)
    yield* animateAlongPath(dot, pathPoints, 0.5, 0.5, 0.75);
    
    // Endpoint → external (progress 0.75 to 1)
    yield* animateAlongPath(dot, pathPoints, 0.6, 0.75, 1);
    
    // Hide dot
    yield* dot().opacity(1, 0).to(0, 0.2);
  }

  // Define path points for each service
  const serviceAStartX = -externalServiceSpacing + rightOffset;
  const serviceAStartY = externalServiceY + externalServiceHeight / 2;
  const serviceAEndpointX = apiStartX + 0 * apiSpacing;
  const serviceAEndpointY = apiY - apiHeight / 2;
  const serviceAFunctionX = functionStartX + 0 * functionSpacing;
  const serviceAFunctionY = functionY - functionSize / 2;
  
  const serviceBStartX = 0 + rightOffset;
  const serviceBStartY = externalServiceY + externalServiceHeight / 2;
  const serviceBEndpointX = apiStartX + 1 * apiSpacing;
  const serviceBEndpointY = apiY - apiHeight / 2;
  const serviceBFunctionX = functionStartX + 1 * functionSpacing;
  const serviceBFunctionY = functionY - functionSize / 2;
  
  const serviceCStartX = externalServiceSpacing + rightOffset;
  const serviceCStartY = externalServiceY + externalServiceHeight / 2;
  const serviceCEndpointX = apiStartX + 3 * apiSpacing;
  const serviceCEndpointY = apiY - apiHeight / 2;
  const serviceCFunctionX = functionStartX + 3 * functionSpacing;
  const serviceCFunctionY = functionY - functionSize / 2;

  const pathAPoints = [
    {x: serviceAStartX, y: serviceAStartY},
    {x: serviceAEndpointX, y: serviceAEndpointY},
    {x: serviceAFunctionX, y: serviceAFunctionY},
    {x: serviceAEndpointX, y: serviceAEndpointY},
    {x: serviceAStartX, y: serviceAStartY},
  ];

  const pathBPoints = [
    {x: serviceBStartX, y: serviceBStartY},
    {x: serviceBEndpointX, y: serviceBEndpointY},
    {x: serviceBFunctionX, y: serviceBFunctionY},
    {x: serviceBEndpointX, y: serviceBEndpointY},
    {x: serviceBStartX, y: serviceBStartY},
  ];

  const pathCPoints = [
    {x: serviceCStartX, y: serviceCStartY},
    {x: serviceCEndpointX, y: serviceCEndpointY},
    {x: serviceCFunctionX, y: serviceCFunctionY},
    {x: serviceCEndpointX, y: serviceCEndpointY},
    {x: serviceCStartX, y: serviceCStartY},
  ];

  // Run continuous cycles with 3 dots per service
  // Spawn dots periodically so there are always 3 in flight per service
  const spawnInterval = 0.5; // Time between spawning new dots (shorter = more dots)
  const totalCycles = 10; // Number of dot spawns per service

  // Start continuous spawning for all services
  yield* all(
    // Service A - spawn dots continuously
    (function* () {
      for (let spawn = 0; spawn < totalCycles; spawn++) {
        const dotIndex = spawn % 3;
        yield* dotCycle(
          requestDotsA[dotIndex],
          pathAPoints,
          catppuccinColors.blue,
          catppuccinColors.red // Order function
        );
        if (spawn < totalCycles - 1) {
          yield* waitFor(spawnInterval);
        }
      }
    })(),
    // Service B - spawn dots continuously, starting after A reaches endpoint
    (function* () {
      yield* waitFor(0.6); // Wait for first A to reach endpoint
      for (let spawn = 0; spawn < totalCycles; spawn++) {
        const dotIndex = spawn % 3;
        yield* dotCycle(
          requestDotsB[dotIndex],
          pathBPoints,
          catppuccinColors.green,
          catppuccinColors.red // Order function
        );
        if (spawn < totalCycles - 1) {
          yield* waitFor(spawnInterval);
        }
      }
    })(),
    // Service C - spawn dots continuously, starting after B reaches endpoint
    (function* () {
      yield* waitFor(1.2); // Wait for first B to reach endpoint
      for (let spawn = 0; spawn < totalCycles; spawn++) {
        const dotIndex = spawn % 3;
        yield* dotCycle(
          requestDotsC[dotIndex],
          pathCPoints,
          catppuccinColors.peach,
          catppuccinColors.pink // Payment function
        );
        if (spawn < totalCycles - 1) {
          yield* waitFor(spawnInterval);
        }
      }
    })(),
  );

  // Wait for remaining dots to complete
  yield* waitFor(3);

  yield* waitFor(1);
});
