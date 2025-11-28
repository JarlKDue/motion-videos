// introSceneFactory.ts
import {makeScene2D, Code, Rect, Txt, lines} from '@motion-canvas/2d';
import {createRef, all} from '@motion-canvas/core';
import {waitFor} from '@motion-canvas/core/lib/flow';
import type {View2D} from '@motion-canvas/2d';

export function createIntroScene(topics: string[], finalTopic: string) {
  // Safety: ensure finalTopic is last in the sequence
  const sequence = topics.includes(finalTopic)
    ? topics
    : [...topics, finalTopic];

  return makeScene2D(function* (view: View2D) {
    const wordRef = createRef<Txt>();
    const container = createRef<Rect>();

    // Add Catppuccin Mocha background
    view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

    view.add(
      <Rect
        ref={container}
        width={'100%'}
        height={'100%'}
        justifyContent={'center'}
        alignItems={'center'}
      >
        <Code
          fontSize={48}
          fontFamily={'JetBrains Mono, monospace'}
          offsetX={-1}
          code="Introduction to "
          x={-350}
          y={0}
        />
        <Txt
          ref={wordRef}
          fontSize={56}
          fontFamily={'JetBrains Mono, monospace'}
          text=""
          fill={'#cdd6f4'}
          opacity={0}
          x={-100}
          y={75}
          textAlign={'center'}
          offsetX={0}
        />
      </Rect>,
    );

    // Fade in the whole block
    container().opacity(0);
    yield* container().opacity(1, 0.78);

    // Catppuccin colors to cycle through
    const catppuccinColors = [
      '#cba6f7', // Mauve
      '#89b4fa', // Blue
      '#a6e3a1', // Green
      '#fab387', // Peach
      '#f5c2e7', // Pink
      '#f38ba8', // Red
      '#f9e2af', // Yellow
      '#f2cdcd', // Flamingo
    ];

    // Cycle through topics
    for (let i = 0; i < sequence.length; i++) {
      const topic = sequence[i];
      const isLast = i === sequence.length - 1;
      
      // Get color for this topic
      const colorIndex = i % catppuccinColors.length;
      const newColor = catppuccinColors[colorIndex];

      // Make visible
      yield* wordRef().opacity(1, 0.13);
      
      if (isLast) {
        // Last topic: Type it out character by character with color
        let currentText = '';
        for (let j = 0; j < topic.length; j++) {
          currentText += topic[j];
          yield* all(
            wordRef().text(currentText, 0.065),
            wordRef().fill(newColor, 0.065)
          );
        }
      } else {
        // Other topics: Simple fast replace with color change
        yield* all(
          wordRef().text(topic, 0.39),
          wordRef().fill(newColor, 0.39)
        );
      }

      // Slight pause between words
      yield* waitFor(isLast ? 1.17 : 0.325);
    }

    // Final word emphasis
    yield* wordRef().fontSize(90, 0.65);
    yield* waitFor(0.8);
    
    // Smooth transition out - zoom and fade for elegant handoff to next scene
    yield* all(
      container().scale(1, 0).to(1.1, 0.6),
      container().opacity(1, 0).to(0, 0.6),
      wordRef().scale(1, 0).to(1.15, 0.6)
    );
  });
}
