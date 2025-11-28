import {makeScene2D, Code, Rect, Txt, lines} from '@motion-canvas/2d';
import {createRef, waitFor, all} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add Catppuccin Mocha background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  const code1 = createRef<Code>();
  const code2 = createRef<Code>();
  const code3 = createRef<Code>();
  const title = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={title}
        text="Code Examples"
        fontSize={48}
        fill={'#cdd6f4'}
        fontFamily={'Consolas, monospace'}
        y={-350}
      />

      {/* Example 1: Basic code display */}
      <Code
        ref={code1}
        fontSize={24}
        fontFamily={'JetBrains Mono, monospace'}
        offsetX={-1}
        x={-400}
        y={-200}
        code={`function greet(name) {
  return \`Hello, \${name}!\`;
}`}
      />

      {/* Example 2: Code with animations */}
      <Code
        ref={code2}
        fontSize={24}
        fontFamily={'JetBrains Mono, monospace'}
        offsetX={-1}
        x={-400}
        y={100}
        code={'const number = 7;'}
      />

      {/* Example 3: Code with selection */}
      <Code
        ref={code3}
        fontSize={24}
        fontFamily={'JetBrains Mono, monospace'}
        offsetX={-1}
        x={400}
        y={0}
        code={`function calculate(a, b) {
  const sum = a + b;
  return sum;
}`}
      />
    </>
  );

  yield* waitFor(1);

  // Example 1: Animate code replacement
  yield* all(
    code1().code.replace(code1().findFirstRange('greet'), 'welcome', 0.6),
    code1().code.replace(code1().findFirstRange('Hello'), 'Welcome', 0.6)
  );

  yield* waitFor(1);

  // Example 2: Append and prepend code
  yield* all(
    code2().code.prepend(0.6)`function example() {\n  `,
    code2().code.append(0.6)`\n}`,
  );

  yield* waitFor(0.6);

  // Replace the variable name
  yield* code2().code.replace(code2().findFirstRange('number'), 'variable', 0.6);

  yield* waitFor(1);

  // Example 3: Code selection animations
  yield* code3().selection(code3().findFirstRange('calculate'), 0.6);
  yield* waitFor(0.6);

  yield* code3().selection(code3().findFirstRange('sum'), 0.6);
  yield* waitFor(0.6);

  yield* code3().selection(lines(1), 0.6);
  yield* waitFor(0.6);

  yield* code3().selection(null, 0.6);

  yield* waitFor(1);
});

