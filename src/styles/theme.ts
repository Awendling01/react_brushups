/**
 * DESIGN SYSTEM & THEME UTILITIES
 * 
 * This file implements a centralized design system following modern CSS-in-JS patterns.
 * Instead of scattered inline styles, we define reusable style objects that:
 * 
 * 1. Ensure visual consistency across all components
 * 2. Make global design changes easy (change once, applies everywhere)
 * 3. Provide IntelliSense for style properties
 * 4. Create a single source of truth for design decisions
 * 
 * Pattern: Base styles + Variant styles = Final component style
 */

import { COLORS } from '../constants';
import type { CSSProperties } from 'react';

/**
 * BUTTON STYLES - Reusable button design system
 * 
 * Follows atomic design principles:
 * - `base`: Core button styles shared by all variants
 * - `primary`, `disabled`, etc.: Specific visual treatments
 * 
 * Usage: {...buttonStyles.base, ...buttonStyles.primary}
 */
export const buttonStyles = {
  // Base styles applied to ALL buttons - ensures consistency
  base: {
    border: 'none',                    // Remove default browser button border
    borderRadius: 4,                   // Subtle rounded corners
    cursor: 'pointer',                 // Hand cursor on hover
    fontSize: '14px',                  // Readable but compact text
    fontWeight: 500,                   // Medium weight for clarity
    transition: 'all 0.2s ease',      // Smooth hover/focus animations
  } as CSSProperties,

  // Primary action buttons (Add Task, Undo, etc.)
  primary: {
    backgroundColor: COLORS.PRIMARY,   // Brand blue background
    color: 'white',                    // High contrast text
    padding: '6px 12px',               // Comfortable click target
  } as CSSProperties,

  // Disabled state - clearly shows button is not interactive
  disabled: {
    backgroundColor: COLORS.DISABLED_BG,  // Muted gray background
    color: COLORS.DISABLED_TEXT,          // Low contrast text
    cursor: 'not-allowed',                // Shows disabled state visually
  } as CSSProperties,

  // Destructive actions (Delete task)
  danger: {
    backgroundColor: COLORS.ERROR,     // Red warns user of dangerous action
    color: 'white',                    // High contrast for importance
    padding: '6px 10px',               // Slightly smaller to reduce accidental clicks
  } as CSSProperties,

  // Positive actions (Restore task)
  success: {
    backgroundColor: COLORS.SUCCESS,   // Green indicates positive outcome
    color: 'white',                    // High contrast text
    padding: '6px 10px',               // Standard secondary action size
  } as CSSProperties,
};

/**
 * LAYOUT STYLES - Flexbox utilities and common layout patterns
 * 
 * Pre-defined layout patterns that solve common UI challenges:
 * - Centering content both horizontally and vertically
 * - Creating responsive card layouts
 * - Flexible row layouts with proper spacing
 */
export const layoutStyles = {
  // Full-screen centered layout - perfect for main app container
  centeredMain: {
    minHeight: "100vh",              // Take full viewport height
    display: "flex",                 // Enable flexbox
    justifyContent: "center",        // Center horizontally
    alignItems: "center",            // Center vertically
    backgroundColor: COLORS.BACKGROUND, // Dark blue backdrop
    padding: 16,                     // Prevent edge-touching on mobile
  } as CSSProperties,

  // Card container - creates elevated content area
  card: {
    width: "100%",                   // Responsive width
    maxWidth: 720,                   // Prevent excessive width on large screens
    padding: 24,                     // Comfortable internal spacing
    backgroundColor: COLORS.CARD_BG, // Light blue background
    borderRadius: 12,                // Rounded corners for modern look
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)", // Subtle depth shadow
  } as CSSProperties,

  // Horizontal flex row - common pattern for form controls
  flexRow: {
    display: 'flex',                 // Horizontal layout
    alignItems: 'center',            // Vertically center items
    gap: 8,                         // Consistent spacing between items
  } as CSSProperties,

  // Space-between layout - for toolbars and action bars
  flexRowSpaceBetween: {
    display: 'flex',                 // Horizontal layout
    justifyContent: 'space-between', // Push items to ends
    alignItems: 'center',            // Vertically center
    gap: 12,                        // Minimum space if items wrap
    flexWrap: 'wrap' as const,      // Allow wrapping on narrow screens
  } as CSSProperties,
};

/**
 * FORM STYLES - Consistent input and form control styling
 * 
 * Standardizes form elements for better user experience:
 * - Consistent padding and border radius
 * - Readable font sizes
 * - Subtle borders that don't distract
 */
export const formStyles = {
  // Text inputs, search fields, etc.
  input: {
    padding: 10,                     // Comfortable touch target
    borderRadius: 4,                 // Matches button border radius
    border: '1px solid #ddd',        // Subtle gray border
    fontSize: '14px',                // Matches button text size
  } as CSSProperties,

  // Dropdown selects, option lists
  select: {
    padding: 8,                      // Slightly smaller than text inputs
    borderRadius: 4,                 // Consistent with other form elements
    border: '1px solid #ddd',        // Matching border style
    fontSize: '14px',                // Readable text size
  } as CSSProperties,
};

/**
 * TASK STYLES - Specialized styling for task list items
 * 
 * Handles the complex visual states of tasks:
 * - Normal active tasks
 * - Completed tasks (strikethrough)
 * - Deleted tasks (faded with different background)
 * 
 * Uses visual hierarchy to communicate task status at a glance.
 */
export const taskStyles = {
  // Base task item layout - horizontal flex with proper spacing
  item: {
    display: "flex",                 // Horizontal layout: [checkbox] [text] [button]
    alignItems: "center",            // Center all items vertically
    gap: 10,                        // Space between checkbox, text, and button
    padding: "10px 8px",             // Comfortable click target with visual separation
    borderBottom: "1px solid #eee",  // Subtle separator between tasks
  } as CSSProperties,

  // Deleted task appearance - visually de-emphasized
  deletedItem: {
    opacity: 0.6,                    // Fade out deleted items
    backgroundColor: COLORS.DELETED_BG, // Light gray background indicates "soft delete"
  } as CSSProperties,

  // Task text area - takes remaining horizontal space
  text: {
    flex: 1,                        // Expand to fill available space
  } as CSSProperties,

  // Deleted task text styling
  deletedText: {
    color: COLORS.DELETED_TEXT,     // Muted text color for deleted items
  } as CSSProperties,

  // Completed task text styling - shows completion visually
  strikethrough: {
    textDecoration: "line-through", // Classic "done" visual indicator
  } as CSSProperties,
};