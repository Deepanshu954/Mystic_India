import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// The chat function is tested in plain Node, without a browser.
if (typeof window !== 'undefined') {
  // jsdom has no layout engine, so it lacks these browser functions.
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  window.matchMedia = (query) =>
    ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList;
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  window.IntersectionObserver = Observer as unknown as typeof IntersectionObserver;
  window.ResizeObserver = Observer as unknown as typeof ResizeObserver;
}

// Needs WebGL, and it is only decoration.
vi.mock('@/components/ui/StarBackground', () => ({ default: () => null }));

beforeEach(() => globalThis.localStorage?.clear());
afterEach(cleanup);
