import { describe, it, expect } from 'vitest';

function createStar(width = 800) {
  return {
    x: Math.random() * (width - 20),
    y: -20,
    radius: 10,
    speed: 2 + Math.random() * 3,
  };
}

describe('Catch the Star Game', () => {
  it('creates a star with valid properties', () => {
    const star = createStar();
    expect(star.x).toBeGreaterThanOrEqual(0);
    expect(star.x).toBeLessThan(800);
    expect(star.y).toBe(-20);
    expect(star.radius).toBe(10);
    expect(star.speed).toBeGreaterThanOrEqual(2);
    expect(star.speed).toBeLessThanOrEqual(5);
  });
});
