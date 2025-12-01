import {makeScene2D, Code, Rect} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add Catppuccin Mocha background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  const code = createRef<Code>();
  const extractedCode = createRef<Code>();

  const fullCode = `class OrderService {
  processOrder(order) {
    // validation logic
    if (!order.items) throw new Error('No items');
    
    // payment processing  
    const payment = this.chargeCard(order);
    
    // shipping logic
    this.scheduleShipment(order);
  }
}`;

  view.add(
    <Code
      ref={code}
      fontSize={24}
      fontFamily={'JetBrains Mono, monospace'}
      code={fullCode}
      selection={null}
    />
  );

  yield* waitFor(0.8); // Wait for code to be parsed
  
  // Highlight the section we're extracting - find the chargeCard line
  // This is safer than trying to select a range
  const chargeCardRange = code().findFirstRange('this.chargeCard');
  if (chargeCardRange) {
    yield* code().selection(chargeCardRange, 0.4);
  }
  yield* waitFor(0.3);
  
  // Clear selection before changing code to avoid errors
  yield* code().selection(null, 0.2);
  yield* waitFor(0.1);

  // Add the extracted code off-screen
  const extractedCodeText = `class PaymentService {
  charge(order) {
    return this.chargeCard(order);
  }
}`;

  view.add(
    <Code
      ref={extractedCode}
      fontSize={24}
      fontFamily={'JetBrains Mono, monospace'}
      x={500}
      opacity={0}
      code={extractedCodeText}
    />
  );

  // Animate: original removes, extracted slides in
  const updatedCode = `class OrderService {
  processOrder(order) {
    if (!order.items) throw new Error('No items');
    this.paymentService.charge(order);
    this.scheduleShipment(order);
  }
}`;

  yield* all(
    code().code(updatedCode, 0.8),
    extractedCode().x(0, 0.8),
    extractedCode().opacity(1, 0.4),
  );
  
  yield* waitFor(1);
});