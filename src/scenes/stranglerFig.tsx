import {Rect, Txt, Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add dark background (Darcula theme style)
  view.add(<Rect size={view.size()} fill={'#2b2b2b'} />);

  // Refs for monolithic system
  const monolithicSystem = createRef<Rect>();
  const components = Array.from({length: 7}, () => createRef<Circle>());
  const componentLabels = Array.from({length: 7}, () => createRef<Txt>());
  
  // Text refs
  const titleText = createRef<Txt>();
  const descriptionText = createRef<Txt>();
  const identificationText = createRef<Txt>();
  
  // Legend refs
  const legendItems = Array.from({length: 3}, () => createRef<Circle>());
  const legendLabels = Array.from({length: 3}, () => createRef<Txt>());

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

      {/* Legend - positioned to the left of the monolith, stacked vertically */}
      {([
        {domain: 'orders' as DomainType, label: 'Orders', x: -350, y: -100},
        {domain: 'communication' as DomainType, label: 'Communication', x: -350, y: 0},
        {domain: 'payments' as DomainType, label: 'Payments', x: -350, y: 100},
      ] as Array<{domain: DomainType, label: string, x: number, y: number}>).map((item, index) => {
        const colors = domainColors[item.domain];
        return (
          <>
            <Circle
              key={`legend-${index}`}
              ref={legendItems[index]}
              size={50}
              fill={colors.fill}
              stroke={colors.stroke}
              lineWidth={3}
              x={item.x}
              y={item.y}
              opacity={1}
            />
            <Txt
              key={`legend-label-${index}`}
              ref={legendLabels[index]}
              text={item.label}
              fontSize={36}
              fill={'#cdd6f4'}
              fontFamily={'Consolas, monospace'}
              x={item.x + 60}
              y={item.y}
              opacity={1}
            />
          </>
        );
      })}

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
    </>
  );

  // === ANIMATION SEQUENCE ===

  // 1. Show title
  yield* titleText().opacity(0, 0).to(1, 0.5);
  yield* waitFor(0.5);

  // 2. Show monolithic system container
  yield* monolithicSystem().opacity(0, 0).to(1, 0.5);
  yield* waitFor(0.3);

  // 3. Show all function circles appearing (the functions existing in the system)
  yield* all(
    ...components.map((component) => 
      component().opacity(0, 0).to(1, 0.4)
    ),
    ...componentLabels.map((label) => 
      label().opacity(0, 0).to(1, 0.4)
    )
  );
  yield* waitFor(1);

  // 4. Show description text about non-correlated functions
  yield* descriptionText().opacity(0, 0).to(1, 0.5);
  yield* waitFor(1.5); // Longer pause to emphasize functions exist first

  // 5. Show identification text before grouping
  yield* all(
    descriptionText().opacity(1, 0).to(0, 0.3),
    identificationText().opacity(0, 0).to(1, 0.5)
  );
  yield* waitFor(1);

  // 6. Add legend items one at a time, pulse and color corresponding functions
  // Orders domain: A(0), B(1), D(3)
  yield* all(
    legendItems[0]().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
  );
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

  // Communication domain: C(2), E(4)
  yield* all(
    legendItems[1]().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
  );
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
    legendItems[2]().scale(1, 0).to(1.2, 0.2).to(1, 0.2)
  );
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

  yield* waitFor(2);
});

