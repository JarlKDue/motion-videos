// Dynamic Layout Options for Pattern Intro
// This file shows different layout options - pick your favorite!

import {makeScene2D, Code, Rect, Txt, Line, Circle} from '@motion-canvas/2d';
import {createRef, all} from '@motion-canvas/core';
import {waitFor} from '@motion-canvas/core/lib/flow';
import type {View2D} from '@motion-canvas/2d';

// ============================================================================
// OPTION 1: Card-Based Layout with Slide-In Animations
// ============================================================================
export function createPatternIntro_Cards(
  why: string[],
  patternName: string
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = why.map(() => createRef<Txt>());
    const cardRefs = why.map(() => createRef<Rect>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();
    const introTextRef = createRef<Code>();

    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    const accentColors = ['#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'];
    const cardSpacing = 90;

    view.add(
      <Rect ref={container} width={'100%'} height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Code ref={introTextRef} fontSize={42} fontFamily={'JetBrains Mono, monospace'} offsetX={-1} code="Introducing," x={0} y={-250} opacity={0} />

        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          return (
            <>
              <Rect
                key={`card-${i}`}
                ref={cardRefs[i]}
                width={600}
                height={70}
                fill={color}
                opacity={0.2}
                radius={12}
                x={-800}
                y={-80 + i * cardSpacing}
                opacity={0}
              />
              <Txt
                key={`text-${i}`}
                ref={whyRefs[i]}
                fontSize={48}
                fontFamily={'JetBrains Mono, monospace'}
                text={benefit}
                fill={color}
                opacity={0}
                x={-800}
                y={-80 + i * cardSpacing}
                textAlign={'center'}
                offsetX={0}
              />
            </>
          );
        })}

        <Txt ref={patternNameRef} fontSize={72} fontFamily={'JetBrains Mono, monospace'} text={patternName} fill={'#cba6f7'} opacity={0} x={0} y={180} textAlign={'center'} offsetX={0} fontWeight={700} />
      </Rect>
    );

    yield* introTextRef().opacity(1, 0.6);
    yield* waitFor(0.4);

    // Slide in cards one by one with typing
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      yield* all(
        cardRefs[i]().x(-800, 0).to(0, 0.5),
        cardRefs[i]().opacity(0, 0).to(0.2, 0.5),
        whyRefs[i]().x(-800, 0).to(0, 0.5),
        whyRefs[i]().opacity(0, 0).to(1, 0.5)
      );
      
      // Type out the text
      let currentText = '';
      for (let j = 0; j < why[i].length; j++) {
        currentText += why[i][j];
        yield* whyRefs[i]().text(currentText, 0.04);
      }
      
      // Pulse the card
      yield* all(
        cardRefs[i]().scale(1, 0).to(1.05, 0.15).to(1, 0.15),
        whyRefs[i]().scale(1, 0).to(1.05, 0.15).to(1, 0.15)
      );
      yield* waitFor(0.2);
    }

    yield* waitFor(0.5);
    yield* all(patternNameRef().opacity(1, 0.6), patternNameRef().scale(0.8, 0).to(1, 0.6));
    yield* waitFor(1.2);
    yield* all(container().scale(1, 0).to(1.1, 0.6), container().opacity(1, 0).to(0, 0.6));
  });
}

// ============================================================================
// OPTION 2: Horizontal Flow with Connecting Lines
// ============================================================================
export function createPatternIntro_Flow(
  why: string[],
  patternName: string
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = why.map(() => createRef<Txt>());
    const lineRefs = why.map(() => createRef<Line>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();
    const introTextRef = createRef<Code>();

    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    const accentColors = ['#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'];
    const spacing = 400;
    const startX = -(why.length - 1) * spacing / 2;

    view.add(
      <Rect ref={container} width={'100%'} height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Code ref={introTextRef} fontSize={42} fontFamily={'JetBrains Mono, monospace'} offsetX={-1} code="Introducing," x={0} y={-250} opacity={0} />

        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const x = startX + i * spacing;
          return (
            <>
              <Line
                key={`line-${i}`}
                ref={lineRefs[i]}
                points={() => [
                  {x: x - 150, y: -50},
                  {x: x + 150, y: -50}
                ]}
                stroke={color}
                lineWidth={4}
                opacity={0}
                endArrow
              />
              <Circle key={`dot-${i}`} size={20} fill={color} x={x} y={-50} opacity={0} />
              <Txt
                key={`text-${i}`}
                ref={whyRefs[i]}
                fontSize={48}
                fontFamily={'JetBrains Mono, monospace'}
                text={benefit}
                fill={color}
                opacity={0}
                x={x}
                y={20}
                textAlign={'center'}
                offsetX={0}
              />
            </>
          );
        })}

        <Txt ref={patternNameRef} fontSize={72} fontFamily={'JetBrains Mono, monospace'} text={patternName} fill={'#cba6f7'} opacity={0} x={0} y={200} textAlign={'center'} offsetX={0} fontWeight={700} />
      </Rect>
    );

    yield* introTextRef().opacity(1, 0.6);
    yield* waitFor(0.4);

    // Animate flow from left to right
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      
      // Show line drawing
      if (i > 0) {
        yield* lineRefs[i - 1]().opacity(1, 0.3);
        yield* lineRefs[i - 1]().end(0, 0).to(1, 0.4);
      }
      
      // Show dot and text
      yield* all(
        whyRefs[i]().opacity(1, 0.3),
        whyRefs[i]().scale(0, 0).to(1, 0.4)
      );
      
      // Type out text
      let currentText = '';
      for (let j = 0; j < why[i].length; j++) {
        currentText += why[i][j];
        yield* whyRefs[i]().text(currentText, 0.04);
      }
      
      yield* waitFor(0.3);
    }

    yield* waitFor(0.5);
    yield* all(patternNameRef().opacity(1, 0.6), patternNameRef().scale(0.8, 0).to(1, 0.6));
    yield* waitFor(1.2);
    yield* all(container().scale(1, 0).to(1.1, 0.6), container().opacity(1, 0).to(0, 0.6));
  });
}

// ============================================================================
// OPTION 3: Staggered Diagonal with Movement
// ============================================================================
export function createPatternIntro_Staggered(
  why: string[],
  patternName: string
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = why.map(() => createRef<Txt>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();
    const introTextRef = createRef<Code>();

    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    const accentColors = ['#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'];
    const baseX = -300;
    const baseY = -60;

    view.add(
      <Rect ref={container} width={'100%'} height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Code ref={introTextRef} fontSize={42} fontFamily={'JetBrains Mono, monospace'} offsetX={-1} code="Introducing," x={0} y={-250} opacity={0} />

        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const offsetX = i * 120;
          const offsetY = i * 80;
          return (
            <Txt
              key={`text-${i}`}
              ref={whyRefs[i]}
              fontSize={56}
              fontFamily={'JetBrains Mono, monospace'}
              text={benefit}
              fill={color}
              opacity={0}
              x={baseX + offsetX - 600}
              y={baseY + offsetY}
              textAlign={'left'}
              offsetX={-1}
            />
          );
        })}

        <Txt ref={patternNameRef} fontSize={72} fontFamily={'JetBrains Mono, monospace'} text={patternName} fill={'#cba6f7'} opacity={0} x={0} y={200} textAlign={'center'} offsetX={0} fontWeight={700} />
      </Rect>
    );

    yield* introTextRef().opacity(1, 0.6);
    yield* waitFor(0.4);

    // Staggered slide-in from left with typing
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      const offsetX = i * 120;
      const offsetY = i * 80;
      const targetX = baseX + offsetX;
      
      // Slide in
      yield* whyRefs[i]().x(targetX - 600, 0).to(targetX, 0.5);
      yield* whyRefs[i]().opacity(1, 0.3);
      
      // Type out
      let currentText = '';
      for (let j = 0; j < why[i].length; j++) {
        currentText += why[i][j];
        yield* whyRefs[i]().text(currentText, 0.04);
      }
      
      // Bounce effect
      yield* whyRefs[i]().scale(1, 0).to(1.1, 0.15).to(1, 0.15);
      yield* waitFor(0.2);
    }

    yield* waitFor(0.5);
    yield* all(patternNameRef().opacity(1, 0.6), patternNameRef().scale(0.8, 0).to(1, 0.6));
    yield* waitFor(1.2);
    yield* all(container().scale(1, 0).to(1.1, 0.6), container().opacity(1, 0).to(0, 0.6));
  });
}

// ============================================================================
// OPTION 4: Circular/Radial Layout
// ============================================================================
export function createPatternIntro_Radial(
  why: string[],
  patternName: string
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = why.map(() => createRef<Txt>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();
    const introTextRef = createRef<Code>();

    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    const accentColors = ['#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'];
    const radius = 200;
    const centerY = -20;

    view.add(
      <Rect ref={container} width={'100%'} height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Code ref={introTextRef} fontSize={42} fontFamily={'JetBrains Mono, monospace'} offsetX={-1} code="Introducing," x={0} y={-250} opacity={0} />

        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const angle = (i / why.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius;
          return (
            <Txt
              key={`text-${i}`}
              ref={whyRefs[i]}
              fontSize={48}
              fontFamily={'JetBrains Mono, monospace'}
              text={benefit}
              fill={color}
              opacity={0}
              x={0}
              y={0}
              textAlign={'center'}
              offsetX={0}
            />
          );
        })}

        <Txt ref={patternNameRef} fontSize={72} fontFamily={'JetBrains Mono, monospace'} text={patternName} fill={'#cba6f7'} opacity={0} x={0} y={centerY + radius + 100} textAlign={'center'} offsetX={0} fontWeight={700} />
      </Rect>
    );

    yield* introTextRef().opacity(1, 0.6);
    yield* waitFor(0.4);

    // Animate in circular pattern
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      const angle = (i / why.length) * Math.PI * 2 - Math.PI / 2;
      const targetX = Math.cos(angle) * radius;
      const targetY = centerY + Math.sin(angle) * radius;
      
      // Start from center, move outward
      yield* all(
        whyRefs[i]().x(0, 0).to(targetX, 0.6),
        whyRefs[i]().y(0, 0).to(targetY, 0.6),
        whyRefs[i]().opacity(1, 0.6),
        whyRefs[i]().scale(0, 0).to(1, 0.6)
      );
      
      // Type out
      let currentText = '';
      for (let j = 0; j < why[i].length; j++) {
        currentText += why[i][j];
        yield* whyRefs[i]().text(currentText, 0.04);
      }
      
      yield* waitFor(0.2);
    }

    yield* waitFor(0.5);
    yield* all(patternNameRef().opacity(1, 0.6), patternNameRef().scale(0.8, 0).to(1, 0.6));
    yield* waitFor(1.2);
    yield* all(container().scale(1, 0).to(1.1, 0.6), container().opacity(1, 0).to(0, 0.6));
  });
}

// ============================================================================
// OPTION 5: Timeline with Progress Indicators (Most Dynamic!)
// ============================================================================
export function createPatternIntro_Timeline(
  why: string[],
  patternName: string
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = why.map(() => createRef<Txt>());
    const progressRefs = why.map(() => createRef<Rect>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();
    const introTextRef = createRef<Code>();
    const timelineLine = createRef<Line>();

    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    const accentColors = ['#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'];
    const timelineY = -40;
    const spacing = 300;
    const startX = -(why.length - 1) * spacing / 2;

    view.add(
      <Rect ref={container} width={'100%'} height={'100%'} justifyContent={'center'} alignItems={'center'}>
        <Code ref={introTextRef} fontSize={42} fontFamily={'JetBrains Mono, monospace'} offsetX={-1} code="Introducing," x={0} y={-250} opacity={0} />

        {/* Timeline line */}
        <Line
          ref={timelineLine}
          points={() => [
            {x: startX - 200, y: timelineY},
            {x: startX + (why.length - 1) * spacing + 200, y: timelineY}
          ]}
          stroke={'#6c7086'}
          lineWidth={3}
          opacity={0}
        />

        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const x = startX + i * spacing;
          return (
            <>
              {/* Progress indicator circle */}
              <Circle key={`circle-${i}`} size={30} fill={color} x={x} y={timelineY} opacity={0} />
              {/* Progress bar */}
              <Rect
                key={`progress-${i}`}
                ref={progressRefs[i]}
                width={0}
                height={6}
                fill={color}
                x={x}
                y={timelineY + 25}
                opacity={0}
              />
              {/* Text */}
              <Txt
                key={`text-${i}`}
                ref={whyRefs[i]}
                fontSize={48}
                fontFamily={'JetBrains Mono, monospace'}
                text={benefit}
                fill={color}
                opacity={0}
                x={x}
                y={timelineY + 80}
                textAlign={'center'}
                offsetX={0}
              />
            </>
          );
        })}

        <Txt ref={patternNameRef} fontSize={72} fontFamily={'JetBrains Mono, monospace'} text={patternName} fill={'#cba6f7'} opacity={0} x={0} y={timelineY + 250} textAlign={'center'} offsetX={0} fontWeight={700} />
      </Rect>
    );

    yield* introTextRef().opacity(1, 0.6);
    yield* waitFor(0.4);

    // Draw timeline
    yield* timelineLine().opacity(1, 0.4);
    yield* timelineLine().end(0, 0).to(1, 0.6);

    // Animate each benefit with progress indicator
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      
      // Show circle pulsing in
      yield* all(
        whyRefs[i]().opacity(1, 0.3),
        whyRefs[i]().scale(0, 0).to(1, 0.4)
      );
      
      // Type out text
      let currentText = '';
      for (let j = 0; j < why[i].length; j++) {
        currentText += why[i][j];
        yield* whyRefs[i]().text(currentText, 0.04);
      }
      
      // Fill progress bar
      yield* all(
        progressRefs[i]().width(0, 0).to(200, 0.5),
        progressRefs[i]().opacity(0, 0).to(1, 0.5)
      );
      
      // Pulse effect
      yield* whyRefs[i]().scale(1, 0).to(1.1, 0.15).to(1, 0.15);
      yield* waitFor(0.2);
    }

    yield* waitFor(0.5);
    yield* all(patternNameRef().opacity(1, 0.6), patternNameRef().scale(0.8, 0).to(1, 0.6));
    yield* waitFor(1.2);
    yield* all(container().scale(1, 0).to(1.1, 0.6), container().opacity(1, 0).to(0, 0.6));
  });
}



