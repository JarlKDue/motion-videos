import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Rect} from '@motion-canvas/2d/lib/components';
import {createSignal, usePlayback} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Catppuccin Mocha
  const base = '#1e1e2e';
  const text = '#cdd6f4';
  const mauve = '#cba6f7';
  const pink = '#f5c2e7';
  const lavender = '#b4befe';
  const blue = '#89b4fa';
  const teal = '#94e2d5';
  const green = '#a6e3a1';

  view.add(
    <Rect width={1920} height={1080} fill={base} />
  );

  const colors = [text, mauve, pink, lavender, blue, teal, green];
  const birdCount = 25;
  const proximityRadius = 80;
  const maxSpeed = 4;
  const separationStrength = 0.4;
  const cohesionStrength = 0.035;      // Increased from 0.02
  const alignmentStrength = 0.1;
  const flockCenterStrength = 0.0009;   // New: pull toward flock center
  const boundaryMargin = 400;
  const boundaryForce = 0.3;

  interface Bird {
    x: ReturnType<typeof createSignal<number>>;
    y: ReturnType<typeof createSignal<number>>;
    vx: number;
    vy: number;
  }

  const birds: Bird[] = [];

  for (let i = 0; i < birdCount; i++) {
    const angle = (i / birdCount) * Math.PI * 2;
    const radius = 100 + Math.random() * 50;

    const bird: Bird = {
      x: createSignal(Math.cos(angle) * radius),
      y: createSignal(Math.sin(angle) * radius),
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    };

    birds.push(bird);

    view.add(
        <Circle
          x={() => bird.x()}
          y={() => bird.y()}
          size={14}
          fill={colors[i % colors.length]}
        />
      );
  }

  function updateFlock() {
    // Calculate global flock center
    let flockCenterX = 0;
    let flockCenterY = 0;
    for (const bird of birds) {
      flockCenterX += bird.x();
      flockCenterY += bird.y();
    }
    flockCenterX /= birds.length;
    flockCenterY /= birds.length;

    for (let i = 0; i < birds.length; i++) {
      const bird = birds[i];
      let separationX = 0;
      let separationY = 0;
      let avgVx = 0;
      let avgVy = 0;
      let centerX = 0;
      let centerY = 0;
      let neighbors = 0;

      for (let j = 0; j < birds.length; j++) {
        if (i === j) continue;

        const other = birds[j];
        const dx = other.x() - bird.x();
        const dy = other.y() - bird.y();
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < proximityRadius && dist > 0) {
          separationX -= (dx / dist) * (proximityRadius - dist);
          separationY -= (dy / dist) * (proximityRadius - dist);

          avgVx += other.vx;
          avgVy += other.vy;

          centerX += other.x();
          centerY += other.y();

          neighbors++;
        }
      }

      if (neighbors > 0) {
        bird.vx += separationX * separationStrength;
        bird.vy += separationY * separationStrength;

        avgVx /= neighbors;
        avgVy /= neighbors;
        bird.vx += (avgVx - bird.vx) * alignmentStrength;
        bird.vy += (avgVy - bird.vy) * alignmentStrength;

        centerX /= neighbors;
        centerY /= neighbors;
        bird.vx += (centerX - bird.x()) * cohesionStrength;
        bird.vy += (centerY - bird.y()) * cohesionStrength;
      }

      // Always pull toward global flock center
      bird.vx += (flockCenterX - bird.x()) * flockCenterStrength;
      bird.vy += (flockCenterY - bird.y()) * flockCenterStrength;

      // Boundary avoidance
      if (bird.x() < -boundaryMargin) bird.vx += boundaryForce;
      if (bird.x() > boundaryMargin) bird.vx -= boundaryForce;
      if (bird.y() < -boundaryMargin) bird.vy += boundaryForce;
      if (bird.y() > boundaryMargin) bird.vy -= boundaryForce;

      // Limit speed
      const speed = Math.sqrt(bird.vx * bird.vx + bird.vy * bird.vy);
      if (speed > maxSpeed) {
        bird.vx = (bird.vx / speed) * maxSpeed;
        bird.vy = (bird.vy / speed) * maxSpeed;
      }

      bird.x(bird.x() + bird.vx);
      bird.y(bird.y() + bird.vy);
    }
  }

  const playback = usePlayback();
  while (playback.time < 20) {
    updateFlock();
    yield;
  }
});