import { describe, it, expect } from 'vitest';
import { 
  STORAGE_KEYS, 
  STORAGE_VERSION, 
  TIMINGS, 
  API, 
  HISTORY, 
  COLORS 
} from '../constants';

describe('Constants', () => {
  describe('STORAGE_KEYS', () => {
    it('has all required storage keys', () => {
      expect(STORAGE_KEYS).toHaveProperty('TASKS');
      expect(STORAGE_KEYS).toHaveProperty('FILTER');
      expect(STORAGE_KEYS).toHaveProperty('QUERY');
      expect(STORAGE_KEYS).toHaveProperty('VERSION');
    });

    it('has consistent naming pattern', () => {
      Object.values(STORAGE_KEYS).forEach(key => {
        expect(key).toMatch(/^rb_/);
      });
    });
  });

  describe('TIMINGS', () => {
    it('has reasonable debounce timing', () => {
      expect(TIMINGS.DEBOUNCE_SEARCH).toBeGreaterThan(100);
      expect(TIMINGS.DEBOUNCE_SEARCH).toBeLessThan(1000);
    });

    it('has reasonable auto-hide timing', () => {
      expect(TIMINGS.REDO_AUTO_HIDE).toBeGreaterThan(1000);
      expect(TIMINGS.REDO_AUTO_HIDE).toBeLessThan(10000);
    });

    it('has query cache timings', () => {
      expect(TIMINGS.QUERY_STALE_TIME).toBeGreaterThan(0);
      expect(TIMINGS.QUERY_GC_TIME).toBeGreaterThan(TIMINGS.QUERY_STALE_TIME);
    });
  });

  describe('API', () => {
    it('has reasonable sample limit', () => {
      expect(API.SAMPLE_LIMIT).toBeGreaterThan(0);
      expect(API.SAMPLE_LIMIT).toBeLessThan(20);
    });

    it('has max todo ID for randomization', () => {
      expect(API.MAX_TODO_ID).toBeGreaterThan(API.SAMPLE_LIMIT);
    });
  });

  describe('HISTORY', () => {
    it('has reasonable max states limit', () => {
      expect(HISTORY.MAX_STATES).toBeGreaterThan(10);
      expect(HISTORY.MAX_STATES).toBeLessThan(1000);
    });
  });

  describe('COLORS', () => {
    it('has all required colors', () => {
      expect(COLORS).toHaveProperty('PRIMARY');
      expect(COLORS).toHaveProperty('SUCCESS');
      expect(COLORS).toHaveProperty('ERROR');
      expect(COLORS).toHaveProperty('BACKGROUND');
      expect(COLORS).toHaveProperty('CARD_BG');
    });

    it('has valid hex color format', () => {
      const hexColorPattern = /^#[0-9A-Fa-f]{6}(ff)?$/;
      
      // Test a few key colors
      expect(COLORS.PRIMARY).toMatch(hexColorPattern);
      expect(COLORS.ERROR).toMatch(hexColorPattern);
      expect(COLORS.SUCCESS).toMatch(hexColorPattern);
    });
  });

  describe('STORAGE_VERSION', () => {
    it('has valid version format', () => {
      expect(STORAGE_VERSION).toMatch(/^v\d+$/);
    });
  });
});