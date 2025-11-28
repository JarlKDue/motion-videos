// patternIntroFactory.ts
import {makeScene2D, Rect, Txt, Circle} from '@motion-canvas/2d';
import {createRef, all} from '@motion-canvas/core';
import {waitFor} from '@motion-canvas/core/lib/flow';
import type {View2D} from '@motion-canvas/2d';

export function createPatternIntro(
  why: string[], // Benefits/value propositions (e.g., ["Zero Downtime", "Zero Caller Awareness", "Migration Pattern"])
  patternName: string // The pattern name (e.g., "The Strangler Fig Pattern")
) {
  return makeScene2D(function* (view: View2D) {
    const whyRefs = Array.from({length: why.length}, () => createRef<Txt>());
    const progressRefs = Array.from({length: why.length}, () => createRef<Rect>());
    const circleRefs = Array.from({length: why.length}, () => createRef<Circle>());
    const patternNameRef = createRef<Txt>();
    const container = createRef<Rect>();

    // Add Catppuccin Mocha background
    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    // Catppuccin accent colors for benefits
    const accentColors = [
      '#89b4fa', // Blue
      '#a6e3a1', // Green
      '#fab387', // Peach
      '#f5c2e7', // Pink
    ];

    // Timeline layout - diagonal staircase
    const baseY = -40;
    const stepX = 300; // Horizontal spacing between steps
    const stepY = 180; // Vertical spacing between steps (staircase effect) - increased
    const startX = -(why.length - 1) * stepX / 2;
    const startY = baseY - (why.length - 1) * stepY / 2; // Center the staircase vertically

    view.add(
      <Rect
        ref={container}
        width={'100%'}
        height={'100%'}
        justifyContent={'center'}
        alignItems={'center'}
      >
        {/* Why benefits with timeline elements - staircase layout */}
        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const x = startX + i * stepX;
          const y = startY + i * stepY; // Each step goes down
          return (
            <Circle
              key={`circle-${i}`}
              ref={circleRefs[i]}
              size={32}
              fill={color}
              x={x}
              y={y}
              opacity={0}
            />
          );
        })}
        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const x = startX + i * stepX;
          const y = startY + i * stepY;
          return (
            <Rect
              key={`progress-${i}`}
              ref={progressRefs[i]}
              width={0}
              height={8}
              fill={color}
              x={x}
              y={y + 30}
              opacity={0}
              radius={4}
            />
          );
        })}
        {why.map((benefit, i) => {
          const color = accentColors[i % accentColors.length];
          const x = startX + i * stepX;
          const y = startY + i * stepY;
          return (
            <Txt
              key={`text-${i}`}
              ref={whyRefs[i]}
              fontSize={52}
              fontFamily={'JetBrains Mono, monospace'}
              text=""
              fill={color}
              opacity={0}
              x={x}
              y={y + 90}
              textAlign={'center'}
              offsetX={0}
            />
          );
        })}

        {/* Pattern name */}
        <Txt
          ref={patternNameRef}
          fontSize={72}
          fontFamily={'JetBrains Mono, monospace'}
          text={patternName}
          fill={'#cba6f7'}
          opacity={0}
          x={0}
          y={startY + (why.length - 1) * stepY + 200}
          textAlign={'center'}
          offsetX={0}
          fontWeight={700}
        />
      </Rect>,
    );

    // Animate each benefit with progress indicator
    for (let i = 0; i < why.length; i++) {
      const color = accentColors[i % accentColors.length];
      const benefit = why[i];
      
      // Show circle pulsing in
      yield* all(
        circleRefs[i]().opacity(0, 0).to(1, 0.3),
        circleRefs[i]().scale(0, 0).to(1.2, 0.2).to(1, 0.2)
      );
      
      // Make text visible first
      yield* whyRefs[i]().opacity(0, 0).to(1, 0.2);
      
      // Type out text character by character
      let currentText = '';
      for (let j = 0; j < benefit.length; j++) {
        currentText += benefit[j];
        yield* whyRefs[i]().text(currentText, 0.05);
      }
      
      // Set color after typing
      yield* whyRefs[i]().fill(color, 0.2);
      
      // Fill progress bar
      yield* all(
        progressRefs[i]().width(0, 0).to(220, 0.5),
        progressRefs[i]().opacity(0, 0).to(1, 0.5)
      );
      
      // Pulse effect on completion
      yield* all(
        whyRefs[i]().scale(1, 0).to(1.08, 0.15).to(1, 0.15),
        circleRefs[i]().scale(1, 0).to(1.15, 0.15).to(1, 0.15)
      );
      
      yield* waitFor(0.3);
    }

    yield* waitFor(0.5);

    // Show pattern name with emphasis
    yield* all(
      patternNameRef().opacity(1, 0.6),
      patternNameRef().scale(0.8, 0).to(1, 0.6)
    );

    yield* waitFor(1.2);

    // Smooth transition out
    yield* all(
      container().scale(1, 0).to(1.1, 0.6),
      container().opacity(1, 0).to(0, 0.6)
    );
  });
}

