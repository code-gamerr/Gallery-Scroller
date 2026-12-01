/**
 * Test setup configuration
 */

import { beforeEach, afterEach, vi } from 'vitest';

// Mock IntersectionObserver for lazy loading tests
global.IntersectionObserver = class IntersectionObserver {
  constructor(callback) {
    this.callback = callback;
    this.observations = [];
  }

  observe(element) {
    this.observations.push(element);
    // Immediately trigger intersection for testing
    this.callback([
      {
        target: element,
        isIntersecting: true,
      },
    ], this);
  }

  unobserve(element) {
    this.observations = this.observations.filter(el => el !== element);
  }

  disconnect() {
    this.observations = [];
  }
};

// Mock matchMedia for prefers-reduced-motion
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Reset DOM before each test
beforeEach(() => {
  document.body.innerHTML = '';
});

// Cleanup after each test
afterEach(() => {
  vi.clearAllMocks();
});
