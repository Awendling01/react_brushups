/**
 * APPLICATION CONSTANTS
 * 
 * This file centralizes all magic numbers, strings, and configuration values
 * to improve maintainability and consistency across the application.
 * Following the DRY principle - Don't Repeat Yourself.
 */

// Application constants

/**
 * STORAGE_KEYS - LocalStorage key names for persisting app state
 * 
 * Prefixed with 'rb_' (react_brushups) to avoid conflicts with other apps.
 * Versioned keys allow for data migration when schema changes.
 */
export const STORAGE_KEYS = {
  TASKS: 'rb_tasks_v1',        // Main task list data
  FILTER: 'rb_filter_v1',      // Current filter selection (all/active/done/deleted)
  QUERY: 'rb_query_v1',        // Current search query string
  VERSION: 'rb_tasks_version', // Data schema version for migration
} as const;

/**
 * STORAGE_VERSION - Current data schema version
 * 
 * When this changes, old localStorage data gets cleared to prevent
 * compatibility issues. Follows semantic versioning pattern.
 */
export const STORAGE_VERSION = 'v2';

/**
 * TIMINGS - Time-based configuration values (in milliseconds)
 * 
 * Centralizes all timing-related magic numbers to make UX adjustments easy.
 * All values are in milliseconds for consistency.
 */
export const TIMINGS = {
  DEBOUNCE_SEARCH: 300,             // Wait time before executing search (prevents excessive filtering)
  REDO_AUTO_HIDE: 5000,             // Hide redo button after 5 seconds of inactivity (clean UI)
  QUERY_STALE_TIME: 5 * 60 * 1000,  // TanStack Query: Consider data fresh for 5 minutes
  QUERY_GC_TIME: 10 * 60 * 1000,    // TanStack Query: Garbage collect unused queries after 10 minutes
} as const;

/**
 * API - External API configuration and constraints
 * 
 * Settings for the JSONPlaceholder API used for sample task data.
 * Controls how many tasks to fetch and randomization bounds.
 */
export const API = {
  SAMPLE_LIMIT: 5,    // Number of sample tasks to fetch at once
  MAX_TODO_ID: 200,   // Highest ID in JSONPlaceholder /todos endpoint (for randomization)
} as const;

/**
 * HISTORY - Undo/Redo system configuration
 * 
 * Controls memory usage and user experience for the history feature.
 * Prevents infinite memory growth while maintaining useful undo depth.
 */
export const HISTORY = {
  MAX_STATES: 50,  // Maximum number of states to keep in undo history (memory limit)
} as const;

/**
 * COLORS - Design system color palette
 * 
 * Centralized color definitions following modern design principles.
 * Uses 8-digit hex codes (with alpha) for better color management.
 * Creates visual hierarchy and consistent brand experience.
 */
export const COLORS = {
  // Primary brand colors
  PRIMARY: '#4299e1',      // Blue - main action buttons, links
  SUCCESS: '#22c55e',      // Green - success states, restore actions
  ERROR: '#ef4444',        // Red - danger states, delete actions
  
  // Layout colors  
  BACKGROUND: '#274470ff', // Dark blue background - creates depth
  CARD_BG: '#26bde3ff',    // Light blue card - main content container
  
  // Interactive states
  DISABLED_BG: '#e2e8f0',  // Light gray - disabled button background
  DISABLED_TEXT: '#a0aec0', // Medium gray - disabled button text
  
  // Task state colors
  DELETED_BG: '#f5f5f5',   // Light gray - deleted task background
  DELETED_TEXT: '#666',    // Dark gray - deleted task text
} as const;

/**
 * KEYBOARD - Keyboard shortcut definitions
 * 
 * Defines which keys trigger which actions for accessibility.
 * Follows standard conventions (Ctrl+Z for undo, Ctrl+Y for redo).
 */
export const KEYBOARD = {
  UNDO: ['z'],        // Ctrl/Cmd + Z
  REDO: ['y', 'Z'],   // Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z
} as const;