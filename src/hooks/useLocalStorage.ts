/**
 * useLocalStorage Hook - Persistent State Management
 * 
 * This custom hook provides a React state interface that automatically
 * persists to localStorage. It's like useState() but the data survives
 * page refreshes and browser sessions.
 * 
 * KEY FEATURES:
 * - Automatic JSON serialization/deserialization
 * - Graceful error handling (corrupted localStorage data)
 * - TypeScript generic for type safety
 * - Synchronizes with React's re-render cycle
 * 
 * USAGE:
 * const [user, setUser] = useLocalStorage('currentUser', null);
 * // Automatically saves to localStorage['currentUser'] on every setUser() call
 * 
 * WHY NEEDED:
 * Without this hook, you'd need to manually call localStorage.setItem()
 * after every state change and localStorage.getItem() on component mount.
 * This hook abstracts that repetitive pattern.
 */

import { useState } from 'react';

/**
 * Custom hook for localStorage with React state synchronization
 * 
 * @param key - localStorage key to store the value under
 * @param initialValue - fallback value if localStorage is empty/corrupted
 * @returns [storedValue, setValue] - tuple matching useState interface
 * 
 * IMPLEMENTATION DETAILS:
 * 1. On first render, tries to load from localStorage
 * 2. If localStorage is empty/corrupted, uses initialValue
 * 3. setValue function automatically persists to localStorage
 * 4. JSON.parse/stringify handles complex objects automatically
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // Initialize state with localStorage value or fallback to default
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Try to get existing value from localStorage
      const item = window.localStorage.getItem(key);
      // Parse JSON or use default if empty
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      // If localStorage is corrupted or unavailable, log and use default
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  // Custom setter that automatically persists to localStorage
  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      // Handle both direct values and function updates (like setState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Update React state (triggers re-render)
      setStoredValue(valueToStore);
      // Persist to localStorage (survives page refresh)
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      // If localStorage is full or unavailable, log but don't crash
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Return useState-compatible interface: [currentValue, setValue]
  return [storedValue, setValue];
}