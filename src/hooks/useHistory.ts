/**
 * useHistory Hook - Undo/Redo State Management System
 * 
 * This hook implements a sophisticated undo/redo system similar to what you'd
 * find in text editors, image editors, or professional applications.
 * 
 * KEY CONCEPTS:
 * 1. HISTORY STACK: Array of previous states, like a stack of photos
 * 2. CURRENT INDEX: Pointer to which "photo" you're currently viewing
 * 3. BRANCHING: When you undo then make a new action, it creates a new timeline
 * 
 * VISUAL REPRESENTATION:
 * History: [State1] [State2] [State3] [State4]
 * Index:       0       1       2    ←3 (current)
 * 
 * After undo():
 * History: [State1] [State2] [State3] [State4]  
 * Index:       0       1    ←2       3
 * 
 * After addToHistory(State5) from index 2:
 * History: [State1] [State2] [State3] [State5]  (State4 removed - branching!)
 * Index:       0       1       2    ←3 (new current)
 * 
 * MEMORY MANAGEMENT:
 * Limits history to prevent memory leaks in long-running applications.
 * Keeps most recent N states (configurable via HISTORY.MAX_STATES).
 * 
 * WHY COMPLEX:
 * Simple undo is easy, but handling branching timelines, memory limits,
 * and edge cases requires careful state management.
 */

import { useState, useCallback } from 'react';
import { HISTORY } from '../constants';
import type { HistoryState } from '../types/index';

/**
 * Custom hook for undo/redo functionality with branching timeline support
 * 
 * @param initialState - The starting state to begin history tracking
 * @returns Object with state management and navigation functions
 */
export function useHistory<T>(initialState: T) {
  // History stack: array of timestamped states
  const [history, setHistory] = useState<HistoryState[]>([
    { tasks: initialState as any, timestamp: Date.now() }
  ]);
  // Current position in the history stack
  const [currentIndex, setCurrentIndex] = useState(0);

  /**
   * Add a new state to history (creates new timeline branch if needed)
   * 
   * BRANCHING BEHAVIOR:
   * If user is at index 2 of [A,B,C,D] and adds state E,
   * result is [A,B,C,E] - D is permanently removed (new timeline)
   */
  const addToHistory = useCallback((state: T) => {
    setHistory(prev => {
      // Remove future states after current index (branching)
      const newHistory = prev.slice(0, currentIndex + 1);
      // Add new state with timestamp
      newHistory.push({ tasks: state as any, timestamp: Date.now() });
      
      // Memory management: keep only recent N states
      if (newHistory.length > HISTORY.MAX_STATES) {
        newHistory.shift();  // Remove oldest state
        setCurrentIndex(curr => curr);  // Keep same relative position
        return newHistory;
      }
      
      // Move current index to newest state
      setCurrentIndex(newHistory.length - 1);
      return newHistory;
    });
  }, [currentIndex]);

  const undo = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  /**
   * Move forward in history (redo previously undone action)
   * 
   * Only works if user has undone actions and hasn't created new timeline
   */
  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, history.length]);

  // Current state based on current index position
  const currentState = history[currentIndex]?.tasks;
  
  // Navigation availability flags
  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  return {
    currentState,      // The state at current index position
    addToHistory,      // Function to save new state
    undo,             // Function to go back one step
    redo,             // Function to go forward one step  
    canUndo,          // Boolean: can go backward
    canRedo,          // Boolean: can go forward
  };
}