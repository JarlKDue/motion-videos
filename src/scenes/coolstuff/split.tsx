import {makeScene2D, Code, Rect} from '@motion-canvas/2d';
import {all, chain, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const source = createRef<Code>();
  const target = createRef<Code>();
  const movingChunk = createRef<Code>();

  // Source file
  view.add(
    <Rect fill={'#1e1e2e'} padding={20} radius={8} x={-300}>
      <Code
        ref={source}
        fontSize={18}
        code={`\
// user-service.ts
export class UserService {
  validateEmail(email: string) {
    return email.includes('@');
  }
  
  createUser(data: UserData) {
    if (!this.validateEmail(data.email)) {
      throw new Error('Invalid');
    }
    return this.repo.save(data);
  }
}`}
      />
    </Rect>
  );

  // Target file (empty initially)
  view.add(
    <Rect fill={'#1e1e2e'} padding={20} radius={8} x={300}>
      <Code
        ref={target}
        fontSize={18}
        code={`\
// validation.ts
export class Validator {
  
}`}
      />
    </Rect>
  );

  yield* waitFor(0.5);

  // Highlight what we're extracting
  yield* source().selection(source().findFirstRange('validateEmail'), 0.3);
  
  yield* waitFor(0.3);

  // Create the moving chunk
  view.add(
    <Code
      ref={movingChunk}
      fontSize={18}
      x={-300}
      y={-50}
      opacity={0}
      code={`validateEmail(email: string) {
  return email.includes('@');
}`}
    />
  );

  // Animate the extraction
  yield* chain(
    movingChunk().opacity(1, 0.2),
    all(
      movingChunk().x(300, 0.8),
      movingChunk().y(0, 0.8),
    ),
    all(
      movingChunk().opacity(0, 0.2),
      source().code(`\
// user-service.ts
export class UserService {
  createUser(data: UserData) {
    if (!this.validator.check(data.email)) {
      throw new Error('Invalid');
    }
    return this.repo.save(data);
  }
}`, 0.5),
      target().code(`\
// validation.ts
export class Validator {
  check(email: string) {
    return email.includes('@');
  }
}`, 0.5),
    ),
  );
});