/**
 * useDebounce Hook - Performance Optimization for Rapid Input Changes
 * 
 * This hook delays updating a value until the user stops changing it for a
 * specified period. It's essential for search inputs and any scenario where
 * you want to avoid excessive API calls or expensive computations.
 * 
 * PROBLEM IT SOLVES:
 * Without debouncing, typing "hello" in a search box would trigger 5 separate
 * search operations (h, he, hel, hell, hello). With debouncing, only the final
 * "hello" triggers a search after the user stops typing.
 * 
 * REAL-WORLD ANALOGY:
 * Like waiting to see if someone is done knocking before answering the door.
 * You don't open the door on the first knock - you wait to see if there are more.
 * 
 * TECHNICAL IMPLEMENTATION:
 * Uses setTimeout to delay updates and clearTimeout to cancel pending updates
 * when new changes come in. Only the final change survives the delay.
 * 
 * PERFORMANCE IMPACT:
 * Can reduce API calls by 80-90% for typical typing scenarios.
 */

import { useState, useEffect } from 'react';

/**
 * Custom hook that debounces a value - delays updates until input stabilizes
 * 
 * @param value - The value to debounce (e.g., search query from input field)
 * @param delay - Milliseconds to wait before updating (e.g., 300ms)
 * @returns debouncedValue - The delayed/stabilized version of the input value
 * 
 * FLOW EXAMPLE:
 * User types "hello" quickly:
 * - Input: "h" → debouncedValue: still "" (waiting)
 * - Input: "he" → debouncedValue: still "" (waiting, previous timer canceled)  
 * - Input: "hel" → debouncedValue: still "" (waiting, previous timer canceled)
 * - Input: "hell" → debouncedValue: still "" (waiting, previous timer canceled)
 * - Input: "hello" → debouncedValue: still "" (waiting, previous timer canceled)
 * - User stops typing for 300ms → debouncedValue: "hello" (timer completes!)
 */
export function useDebounce<T>(value: T, delay: number): T {
  // Store the delayed version of the value
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Create a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);  // Finally update after delay
    }, delay);

    // Cleanup function: cancel the timer if value changes again
    return () => {
      clearTimeout(handler);  // Cancel pending update - user is still typing!
    };
  }, [value, delay]);  // Re-run effect when input value or delay changes

  return debouncedValue;  // Return the stabilized value
}