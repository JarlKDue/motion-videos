import {Rect, Txt, Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add dark background (Darcula theme style) - already visible since intro fades to black
  view.add(<Rect size={view.size()} fill={'#2b2b2b'} />);

  // Refs for monolithic system
  const monolithicSystem = createRef<Rect>();
  const components = Array.from({length: 7}, () => createRef<Circle>());
  const componentLabels = Array.from({length: 7}, () => createRef<Txt>());
  
  // Text refs
  const titleText = createRef<Txt>();
  const descriptionText = createRef<Txt>();
  const identificationText = createRef<Txt>();
  const nextStepText = createRef<Txt>();
  const callingServicesText = createRef<Txt>();
  
  // New domain square
  const newDomainSquare = createRef<Rect>();
  const newDomainLabel = createRef<Txt>();
  
  // Function A in new Orders domain
  const newDomainFunctionA = createRef<Circle>();
  const newDomainLabelA = createRef<Txt>();
  
  // Call flow visualization
  const incomingCall = createRef<Circle>();
  const redirectLine = createRef<Line>();
  const replyLine = createRef<Line>();
  const outgoingReply = createRef<Circle>();

  // External service refs
  const externalService = createRef<Rect>();
  const externalServiceLabel = createRef<Txt>();
  const externalCallLine = createRef<Line>();
  const externalReplyLine = createRef<Line>();

  // Component positions - randomly scattered within the monolithic system (600x400)
  // Keeping them within bounds with some padding
  const componentPositions = [
    {x: -220, y: -120, label: 'A'}, // Random top-left area
    {x: -180, y: 80, label: 'B'},   // Random left area
    {x: -50, y: -160, label: 'C'},  // Random top area
    {x: 180, y: -140, label: 'D'},  // Random top-right area
    {x: 50, y: 20, label: 'E'},     // Random center-right area
    {x: -80, y: 140, label: 'F'},   // Random bottom-left area
    {x: 240, y: 100, label: 'G'},   // Random bottom-right area
  ];

  // Domain groupings and colors
  // Orders: A(0), B(1), D(3) - Purple/Mauve
  // Communication: C(2), E(4) - Teal
  // Payments: F(5), G(6) - Yellow
  type DomainType = 'orders' | 'communication' | 'payments';
  const domainColors: Record<DomainType, {fill: string, stroke: string}> = {
    orders: {fill: '#cba6f7', stroke: '#b4befe'},
    communication: {fill: '#94e2d5', stroke: '#89dceb'},
    payments: {fill: '#f9e2af', stroke: '#fab387'},
  };
  
  // Map component index to domain
  const componentDomainMap: DomainType[] = [
    'orders',      // A
    'orders',      // B
    'communication', // C
    'orders',      // D
    'communication', // E
    'payments',    // F
    'payments',    // G
  ];

  view.add(
    <>
      {/* Title */}
      <Txt
        ref={titleText}
        text="Monolithic System"
        fontSize={48}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={-350}
        opacity={0}
      />

      {/* Monolithic System Container */}
      <Rect
        ref={monolithicSystem}
        width={600}
        height={400}
        fill={'#313244'}
        stroke={'#6c7086'}
        lineWidth={4}
        radius={20}
        x={0}
        y={0}
        opacity={0}
      >
        {/* Function circles - 7 circles representing functions */}
        {components.map((component, index) => {
          const pos = componentPositions[index];
          const domain = componentDomainMap[index];
          const colors = domainColors[domain];
          return (
            <>
              <Circle
                key={`function-${index}`}
                ref={component}
                size={60}
                fill={'#89b4fa'}
                stroke={'#74c7ec'}
                lineWidth={3}
                x={pos.x}
                y={pos.y}
                opacity={0}
              />
              <Txt
                key={`label-${index}`}
                ref={componentLabels[index]}
                text={pos.label}
                fontSize={32}
                fill={'#000000'}
                fontFamily={'Consolas, monospace'}
                x={pos.x}
                y={pos.y}
                opacity={0}
              />
            </>
          );
        })}
      </Rect>

      {/* Description text */}
      <Txt
        ref={descriptionText}
        text="A monolithic system consists of many non-correlated functions"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={280}
        textAlign={'center'}
        width={view.size().x - 100}
        opacity={0}
      />

      {/* Identification text */}
      <Txt
        ref={identificationText}
        text="First step is to try to identify rough domains / subdomains within the monolith"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={280}
        textAlign={'center'}
        width={view.size().x - 100}
        opacity={0}
      />

      {/* Next step text */}
      <Txt
        ref={nextStepText}
        text="We can now move functions out of the monolith and into new domains"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={280}
        textAlign={'center'}
        width={view.size().x - 100}
        opacity={0}
      />

      {/* Calling services text */}
      <Txt
        ref={callingServicesText}
        text="We've successfully moved A, however, calling services haven't noticed"
        fontSize={32}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={0}
        y={280}
        textAlign={'center'}
        width={view.size().x - 100}
        opacity={0}
      />

      {/* New domain square - Orders domain example with complementary colors */}
      <Rect
        ref={newDomainSquare}
        width={300}
        height={300}
        fill={'#45475a'}
        stroke={'#CBA6F7'}
        lineWidth={4}
        radius={20}
        x={600}
        y={0}
        opacity={0}
      >
        {/* Function A in new Orders domain */}
        <Circle
          ref={newDomainFunctionA}
          size={60}
          fill={'#cba6f7'}
          stroke={'#b4befe'}
          lineWidth={3}
          x={0}
          y={0}
          opacity={0}
        />
        <Txt
          ref={newDomainLabelA}
          text="A"
          fontSize={32}
          fill={'#000000'}
          fontFamily={'Consolas, monospace'}
          x={0}
          y={0}
          opacity={0}
        />
      </Rect>

      {/* Orders domain label */}
      <Txt
        ref={newDomainLabel}
        text="Orders"
        fontSize={36}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={600}
        y={-180}
        textAlign={'center'}
        opacity={0}
      />

      {/* Call flow visualization */}
      {/* Incoming call to empty A */}
      <Circle
        ref={incomingCall}
        size={20}
        fill={'#f38ba8'}
        x={-320}
        y={-120}
        opacity={0}
      />
      
      {/* Redirect line from empty A to new A */}
      <Line
        ref={redirectLine}
        points={() => [
          componentPositions[0], // Empty A position: {x: -220, y: -120}
          {x: 600, y: 0} // New A position
        ]}
        stroke={'#f38ba8'}
        lineWidth={3}
        endArrow={true}
        opacity={0}
      />
      
      {/* Reply line from new A back to empty A */}
      <Line
        ref={replyLine}
        points={() => [
          {x: 600, y: 0}, // New A position
          componentPositions[0] // Empty A position: {x: -220, y: -120}
        ]}
        stroke={'#a6e3a1'}
        lineWidth={3}
        endArrow={true}
        opacity={0}
      />
      
      {/* Outgoing reply from empty A */}
      <Circle
        ref={outgoingReply}
        size={20}
        fill={'#a6e3a1'}
        x={-320}
        y={-120}
        opacity={0}
      />

      {/* External Service */}
      <Rect
        ref={externalService}
        width={200}
        height={150}
        fill={'#1e1e2e'}
        stroke={'#89b4fa'}
        lineWidth={3}
        radius={15}
        x={-600}
        y={0}
        opacity={0}
      />
      <Txt
        ref={externalServiceLabel}
        text="External Service"
        fontSize={24}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        x={-600}
        y={0}
        textAlign={'center'}
        opacity={0}
      />

      {/* External service call line */}
      <Line
        ref={externalCallLine}
        points={() => [
          {x: -500, y: 0}, // External service right edge
          componentPositions[0] // Always old A position in monolith
        ]}
        stroke={'#f38ba8'}
        lineWidth={2}
        endArrow={true}
        opacity={0}
      />

      {/* External service reply line */}
      <Line
        ref={externalReplyLine}
        points={() => [
          componentPositions[0], // Always old A position in monolith
          {x: -500, y: 0} // External service right edge
        ]}
        stroke={'#a6e3a1'}
        lineWidth={2}
        endArrow={true}
        opacity={0}
      />
    </>
  );

  // === ANIMATION SEQUENCE ===

  // Helper function for external service call/reply cycle
  // Always calls the old A position in the monolith
  function* externalServiceCall() {
    // Show call line
    yield* externalCallLine().opacity(0, 0).to(1, 0.2);
    yield* externalCallLine().end(0, 0).to(1, 0.6);
    
    // Old A pulses when receiving call
    yield* all(
      components[0]().scale(1, 0).to(1.4, 0.15).to(1, 0.15),
      componentLabels[0]().scale(1, 0).to(1.4, 0.15).to(1, 0.15)
    );
    
    yield* waitFor(0.2);
    
    // Show reply line
    yield* externalReplyLine().opacity(0, 0).to(1, 0.2);
    yield* externalReplyLine().end(0, 0).to(1, 0.6);
    
    yield* waitFor(0.3);
    
    // Fade out lines
    yield* all(
      externalReplyLine().opacity(1, 0).to(0, 0.2),
      externalCallLine().opacity(1, 0).to(0, 0.2)
    );
  }

  // 1. Show title
  yield* titleText().opacity(0, 0).to(1, 0.5);
  yield* waitFor(0.5);

  // 2. Show external service
  yield* all(
    externalService().opacity(0, 0).to(1, 0.5),
    externalServiceLabel().opacity(0, 0).to(1, 0.5)
  );
  yield* waitFor(0.3);

  // 3. Show monolithic system container
  yield* monolithicSystem().opacity(0, 0).to(1, 0.5);
  yield* waitFor(0.3);

  // 4. Show all function circles appearing (the functions existing in the system)
  yield* all(
    ...components.map((component) => 
      component().opacity(0, 0).to(1, 0.4)
    ),
    ...componentLabels.map((label) => 
      label().opacity(0, 0).to(1, 0.4)
    )
  );
  yield* waitFor(0.5);

  // Start continuous external service calls to A (in background)
  // First call to A in monolith
  yield* externalServiceCall();
  yield* waitFor(0.3);

  // 5. Show description text about non-correlated functions
  yield* descriptionText().opacity(0, 0).to(1, 0.5);
  yield* waitFor(0.5);

  // Another call to A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 6. Show identification text before grouping
  yield* all(
    descriptionText().opacity(1, 0).to(0, 0.3),
    identificationText().opacity(0, 0).to(1, 0.5)
  );
  yield* waitFor(0.5);

  // Another call to A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 7. Color functions by domain
  // Orders domain: A(0), B(1), D(3)
  yield* all(
    ...components.map((component, index) => {
      if (componentDomainMap[index] === 'orders') {
        const colors = domainColors.orders;
        return all(
          component().fill('#89b4fa', 0).to(colors.fill, 0.6),
          component().stroke('#74c7ec', 0).to(colors.stroke, 0.6),
          component().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
        );
      }
      return waitFor(0);
    })
  );
  yield* waitFor(0.3);

  // Another call to A
  yield* externalServiceCall();
  yield* waitFor(0.3);

  // Communication domain: C(2), E(4)
  yield* all(
    ...components.map((component, index) => {
      if (componentDomainMap[index] === 'communication') {
        const colors = domainColors.communication;
        return all(
          component().fill('#89b4fa', 0).to(colors.fill, 0.6),
          component().stroke('#74c7ec', 0).to(colors.stroke, 0.6),
          component().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
        );
      }
      return waitFor(0);
    })
  );
  yield* waitFor(0.3);

  // Payments domain: F(5), G(6)
  yield* all(
    ...components.map((component, index) => {
      if (componentDomainMap[index] === 'payments') {
        const colors = domainColors.payments;
        return all(
          component().fill('#89b4fa', 0).to(colors.fill, 0.6),
          component().stroke('#74c7ec', 0).to(colors.stroke, 0.6),
          component().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
        );
      }
      return waitFor(0);
    })
  );

  yield* waitFor(0.5);

  // Another call to A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 8. Show next step text and new domain square
  yield* all(
    identificationText().opacity(1, 0).to(0, 0.3),
    nextStepText().opacity(0, 0).to(1, 0.5)
  );
  yield* waitFor(0.5);
  
  // Show the new domain square and label
  yield* all(
    newDomainSquare().opacity(0, 0).to(1, 0.6),
    newDomainLabel().opacity(0, 0).to(1, 0.6)
  );

  yield* waitFor(0.5);

  // Another call to A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 9. Move function A from monolith to Orders domain
  // Remove fill color from A in monolith (make it hollow)
  const ordersColors = domainColors.orders;
  yield* components[0]().fill(ordersColors.fill, 0).to('#2b2b2b', 0.5);

  yield* waitFor(0.3);

  // Show A in new Orders domain
  yield* all(
    newDomainFunctionA().opacity(0, 0).to(1, 0.6),
    newDomainLabelA().opacity(0, 0).to(1, 0.6)
  );

  yield* waitFor(0.5);

  // External service still calls old A (unaffected by migration)
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 10. Show calling services text
  yield* all(
    nextStepText().opacity(1, 0).to(0, 0.3),
    callingServicesText().opacity(0, 0).to(1, 0.5)
  );
  yield* waitFor(0.5);

  // Another call to old A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // 11. Show incoming call approaching empty A (demonstration of redirect)
  yield* incomingCall().opacity(0, 0).to(1, 0.3);
  yield* incomingCall().x(-320, 0).to(componentPositions[0].x - 40, 0.8);
  
  // Empty A receives the call (pulse)
  yield* all(
    components[0]().scale(1, 0).to(1.3, 0.2).to(1, 0.2),
    componentLabels[0]().scale(1, 0).to(1.3, 0.2).to(1, 0.2),
    incomingCall().opacity(1, 0).to(0, 0.2)
  );

  yield* waitFor(0.2);

  // 12. Show redirect line from empty A to new A
  yield* redirectLine().opacity(0, 0).to(1, 0.3);
  yield* redirectLine().end(0, 0).to(1, 0.6);

  yield* waitFor(0.2);

  // New A processes the call (pulse)
  yield* all(
    newDomainFunctionA().scale(1, 0).to(1.3, 0.2).to(1, 0.2),
    newDomainLabelA().scale(1, 0).to(1.3, 0.2).to(1, 0.2)
  );

  yield* waitFor(0.3);

  // 13. Show reply line from new A back to empty A
  yield* replyLine().opacity(0, 0).to(1, 0.3);
  yield* replyLine().end(0, 0).to(1, 0.6);

  yield* waitFor(0.2);

  // Empty A sends the reply (pulse)
  yield* all(
    components[0]().scale(1, 0).to(1.3, 0.2).to(1, 0.2),
    componentLabels[0]().scale(1, 0).to(1.3, 0.2).to(1, 0.2)
  );

  yield* waitFor(0.2);

  // 14. Show outgoing reply leaving empty A
  yield* all(
    outgoingReply().opacity(0, 0).to(1, 0.3),
    outgoingReply().x(componentPositions[0].x - 40, 0).to(-320, 0.8)
  );
  yield* outgoingReply().opacity(1, 0).to(0, 0.3);

  // Clean up lines
  yield* waitFor(0.5);
  yield* all(
    redirectLine().opacity(1, 0).to(0, 0.3),
    replyLine().opacity(1, 0).to(0, 0.3)
  );

  yield* waitFor(0.5);

  // Continue external service calls to old A
  yield* externalServiceCall();
  yield* waitFor(0.5);

  // One more call
  yield* externalServiceCall();

  yield* waitFor(1);
});

