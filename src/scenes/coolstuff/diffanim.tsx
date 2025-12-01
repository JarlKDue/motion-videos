import {makeScene2D, Code, Rect} from '@motion-canvas/2d';
import {createRef, waitFor} from '@motion-canvas/core';
import type {View2D} from '@motion-canvas/2d';

export default makeScene2D(function* (view: View2D) {
  // Add Catppuccin Mocha background
  view.add(<Rect size={view.size()} fill={'#1e1e2e'} />);

  const code = createRef<Code>();

  const beforeCode = `// Before extraction
class UserController {
  async createUser(data) {
    // validation
    if (!data.email) throw new Error('Email required');
    if (!data.name) throw new Error('Name required');
    
    // persistence
    const user = await db.users.create(data);
    
    // notification
    await sendWelcomeEmail(user);
    
    return user;
  }
}`;

  const afterCode = `// After extraction
class UserController {
  constructor(
    private validator: UserValidator,
    private repo: UserRepository,
    private notifier: UserNotifier
  ) {}

  async createUser(data) {
    this.validator.validate(data);
    const user = await this.repo.create(data);
    await this.notifier.welcome(user);
    return user;
  }
}`;

  view.add(
    <Code
      ref={code}
      fontSize={22}
      fontFamily={'JetBrains Mono, monospace'}
      code={beforeCode}
    />
  );

  yield* waitFor(1);

  // The diff algorithm handles the animation automatically!
  yield* code().code(afterCode, 1.2);

  yield* waitFor(0.5);

  // Animate back to show the contrast - just call code() again with original
  yield* code().code(beforeCode, 1.2);
  
  yield* waitFor(1);
});