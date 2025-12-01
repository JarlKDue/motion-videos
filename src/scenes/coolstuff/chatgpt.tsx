// scenes/extract-function.tsx
import {makeScene2D, Code, Line, Txt, Rect} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';
 
export default makeScene2D(function* (view: View2D) {
  // Add background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  const before = createRef<Code>();
  const after = createRef<Code>();
  const label = createRef<Txt>();
  const arrow = createRef<Line>();

  const beforeCode = `
function processOrder(order) {
  // 1. Validate input
  if (!order || order.items.length === 0) {
    throw new Error('Empty order is not allowed');
  }

  // 2. Price calculation
  let subtotal = 0;
  for (const item of order.items) {
    const linePrice = item.unitPrice * item.quantity;
    subtotal += linePrice;
  }

  // Apply discount
  let discounted = subtotal;
  if (order.customer.isVip) {
    discounted = discounted * 0.9;
  }

  // Taxes
  const taxed = discounted * 1.25;

  // 3. Send confirmation
  console.log(\`Sending confirmation to \${order.customer.email}\`);
  // ... email logic ...
}
`.trim();

  const afterCode = `
function processOrder(order) {
  validateOrder(order);
  const total = computeTotal(order);
  sendConfirmation(order, total);
}

function validateOrder(order) {
  if (!order || order.items.length === 0) {
    throw new Error('Empty order is not allowed');
  }
}

function computeTotal(order) {
  let subtotal = 0;
  for (const item of order.items) {
    const linePrice = item.unitPrice * item.quantity;
    subtotal += linePrice;
  }

  let discounted = subtotal;
  if (order.customer.isVip) {
    discounted = discounted * 0.9;
  }

  const taxed = discounted * 1.25;
  return taxed;
}

function sendConfirmation(order, total) {
  console.log(\`Sending confirmation of \${total} to \${order.customer.email}\`);
  // ... email logic ...
}
`.trim();

  // Layout
  view.add(
    <>
      <Code
        ref={before}
        x={-500}
        fontSize={28}
        offsetX={-1}
        code={beforeCode}
      />
      <Code
        ref={after}
        x={500}
        fontSize={28}
        offsetX={-1}
        opacity={0}
        code={afterCode}
      />

      <Txt
        ref={label}
        text={'Extract function'}
        opacity={0}
        y={-250}
        fontSize={40}
        fill={'#cdd6f4'}
        fontFamily={'JetBrains Mono, monospace'}
      />

      <Line
        ref={arrow}
        points={() => [
          {x: -150, y: 0},
          {x: 150, y: 0},
        ]}
        stroke={'#cdd6f4'}
        lineWidth={4}
        endArrow={true}
        opacity={0}
      />
    </>,
  );

  // Small pause at start
  yield* waitFor(0.5);

  // 1) Highlight the "price/discount/tax" block in the BEFORE code
  const pricingRange = before().findFirstRange('  // 2. Price calculation');
  const taxRange = before().findFirstRange('  // 3. Send confirmation');

  // selection takes a range; we build one spanning from the
  // pricing comment down to just before the confirmation section.
  if (pricingRange && taxRange) {
    // Create a range from start of pricing to start of tax section
    const pricingBlock: typeof pricingRange = [pricingRange[0], taxRange[0]];
    yield* before().selection(pricingBlock, 0.7);
  }
  yield* waitFor(0.6);

  // 2) Bring in label + arrow to indicate "we're extracting this"
  yield* all(
    label().opacity(1, 0.6),
    arrow().opacity(1, 0.6),
  );
  yield* waitFor(0.6);

  // 3) Fade in the AFTER code on the right
  yield* after().opacity(1, 0.7);
  yield* waitFor(0.4);

  // 4) Highlight the new computeTotal function in the AFTER code
  const computeRange = after().findFirstRange('function computeTotal');
  const sendRange = after().findFirstRange('function sendConfirmation');

  if (computeRange && sendRange) {
    const computeBlock: typeof computeRange = [computeRange[0], sendRange[0]];
    yield* all(
      before().selection(null, 0.5),     // clear selection on left
      after().selection(computeBlock, 0.7), // highlight extracted function
    );
  }
  yield* waitFor(0.7);

  // 5) Finally, highlight the now-clean processOrder on the right
  const processRange = after().findFirstRange('function processOrder');
  const endOfProcess = after().findFirstRange('function validateOrder');

  if (processRange && endOfProcess) {
    const processBlock: typeof processRange = [processRange[0], endOfProcess[0]];
    yield* all(
      after().selection(processBlock, 0.6),
      label().text('Now much easier to read', 0.6),
    );
  }

  yield* waitFor(1.0);

  // 6) Clear selection and dim the arrow/label to end
  yield* all(
    after().selection(null, 0.5),
    label().opacity(0.5, 0.5),
    arrow().opacity(0.2, 0.5),
  );

  yield* waitFor(0.5);
});
