/**
 * TASK CONTEXT - CENTRAL STATE MANAGEMENT SYSTEM
 * 
 * This file implements the heart of the application's state management using
 * React's Context API + useReducer pattern. It's like Redux but built into React.
 * 
 * ARCHITECTURE OVERVIEW:
 * 
 * 1. CONTEXT PATTERN: Provides global state to any component in the tree
 *    - Eliminates prop drilling (passing props through 5+ components)
 *    - Single source of truth for all task-related state
 * 
 * 2. REDUCER PATTERN: Pure functions for predictable state updates
 *    - All state changes go through the reducer (like Redux)
 *    - Each action type has a clear transformation function
 *    - Easy to debug, test, and reason about
 * 
 * 3. CUSTOM HOOKS INTEGRATION: Combines multiple advanced patterns
 *    - useLocalStorage: Persistent data across browser sessions
 *    - useDebounce: Performance optimization for search
 *    - useHistory: Undo/redo functionality
 * 
 * 4. DATA FLOW:
 *    User Action → Dispatch Action → Reducer → New State → Auto-save to localStorage
 *    
 * 5. FILTERING & SEARCH:
 *    Raw tasks → Filter by status → Search by text → Final displayed tasks
 * 
 * WHY THIS PATTERN:
 * - Scalable: Easy to add new task operations
 * - Testable: Pure reducer functions are easy to unit test
 * - Debuggable: Clear action history and state transformations
 * - Performant: Only re-renders components that use changed data
 */

import { createContext, useContext, useReducer, useMemo, useEffect, useState, ReactNode } from 'react';
import type { Task, TaskFilter, TaskContextValue, TaskAction } from '../types/index';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';
import { useHistory } from '../hooks/useHistory';
import { STORAGE_KEYS, API, TIMINGS } from '../constants';

/**
 * Utility function to generate unique IDs for new tasks
 * Uses modern Web Crypto API for cryptographically secure random UUIDs
 */
function randUuid(): string {
  return crypto.randomUUID();
}

/**
 * TASK REDUCER - Pure State Transformation Functions
 * 
 * This reducer handles all task state changes in a predictable way.
 * Each action type represents a specific user intention and produces
 * a new state without mutating the existing state (immutable updates).
 * 
 * ACTION TYPES:
 * - SET_TASKS: Replace entire task list (used for undo/redo and initial load)
 * - ADD_TASK: Prepend new task to beginning of list (newest first)
 * - TOGGLE_TASK: Flip the done status of a specific task
 * - DELETE_TASK: Mark task as deleted (soft delete - can be restored)
 * - RESTORE_TASK: Unmark deleted status (undo soft delete)
 */
function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'SET_TASKS':
      // Complete state replacement (used by undo/redo system)
      return action.payload;
      
    case 'ADD_TASK':
      // Add new task at beginning for recency
      return [action.payload, ...state];
      
    case 'TOGGLE_TASK':
      // Update specific task's completion status
      return state.map(task =>
        task.id === action.payload ? { ...task, done: !task.done } : task
      );
      
    case 'DELETE_TASK':
      // Soft delete - mark as deleted but keep in state
      return state.map(task =>
        task.id === action.payload ? { ...task, deleted: true } : task
      );
      
    case 'RESTORE_TASK':
      // Undo soft delete
      return state.map(task =>
        task.id === action.payload ? { ...task, deleted: false } : task
      );
      
    default:
      // TypeScript exhaustiveness check - ensures all actions are handled
      return state;
  }
}

/**
 * React Context for global task state
 * Provides task data and operations to any component in the app tree
 */
const TaskContext = createContext<TaskContextValue | undefined>(undefined);

/**
 * TASK PROVIDER COMPONENT - The State Management Hub
 * 
 * This component orchestrates all the complex state management patterns:
 * - Local state with useReducer
 * - Persistent storage with localStorage  
 * - History/undo system
 * - Debounced search performance
 * - Filtered data computation
 * - External API integration
 */
export function TaskProvider({ children }: { children: ReactNode }) {
  /**
   * Initialize tasks from localStorage with version migration
   * 
   * Handles data schema changes gracefully - when app structure changes,
   * old localStorage data is cleared to prevent compatibility issues.
   */
  const getInitialTasks = (): Task[] => {
    // Check if stored data matches current app version
    const currentVersion = localStorage.getItem(STORAGE_KEYS.VERSION);
    
    if (currentVersion !== 'v2') {
      // Clear incompatible old data and set new version
      localStorage.removeItem(STORAGE_KEYS.TASKS);
      localStorage.setItem(STORAGE_KEYS.VERSION, 'v2');
      return []; // Start fresh with empty task list
    }

    const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (!raw) return [];
    
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Migrate old tasks to include deleted property
        return parsed.map(task => ({
          ...task,
          deleted: task.deleted ?? false
        }));
      }
      return [];
    } catch {
      return [];
    }
  };

  const [tasks, dispatch] = useReducer(taskReducer, getInitialTasks());
  const [filter, setFilter] = useLocalStorage<TaskFilter>('rb_filter_v1', 'all');
  const [query, setQuery] = useLocalStorage<string>('rb_query_v1', '');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Debounced search query
  const debouncedQuery = useDebounce(query, TIMINGS.DEBOUNCE_SEARCH);

  // History management for undo/redo
  const { currentState, addToHistory, undo, redo, canUndo, canRedo } = useHistory(tasks);

  // Sync history state with current tasks
  useEffect(() => {
    if (currentState && currentState !== tasks) {
      dispatch({ type: 'SET_TASKS', payload: currentState });
    }
  }, [currentState, tasks]);

  // Persist tasks to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  // Filtered tasks based on filter and search
  const filteredTasks = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    return tasks.filter(task => {
      const matchStatus =
        filter === 'all' ? !task.deleted :
        filter === 'active' ? !task.done && !task.deleted :
        filter === 'done' ? task.done && !task.deleted :
        filter === 'deleted' ? task.deleted :
        true;

      const matchQuery = q ? task.text.toLowerCase().includes(q) : true;

      return matchStatus && matchQuery;
    });
  }, [tasks, filter, debouncedQuery]);

  // Actions
  const addTask = (text: string) => {
    const newTask: Task = {
      id: randUuid(),
      text,
      done: false,
      deleted: false,
      createdAt: Date.now(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    addToHistory([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
    const newTasks = tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    addToHistory(newTasks);
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
    const newTasks = tasks.map(task =>
      task.id === id ? { ...task, deleted: true } : task
    );
    addToHistory(newTasks);
  };

  const restoreTask = (id: string) => {
    dispatch({ type: 'RESTORE_TASK', payload: id });
    const newTasks = tasks.map(task =>
      task.id === id ? { ...task, deleted: false } : task
    );
    addToHistory(newTasks);
  };

  const loadSampleTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      // Get random starting point for variety (1-195 so we can get 5 todos)
      const start = Math.floor(Math.random() * (API.MAX_TODO_ID - API.SAMPLE_LIMIT)) + 1;
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/todos?_start=${start}&_limit=${API.SAMPLE_LIMIT}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      const mapped: Task[] = data.map((t: any) => ({
        id: randUuid(), // Always generate new IDs for our app
        text: t.title,
        done: t.completed,
        deleted: false,
        createdAt: Date.now(),
      }));

      // Always add the new tasks (no deduplication since we're generating new IDs)
      const updatedTasks = [...mapped, ...tasks];
      dispatch({ type: 'SET_TASKS', payload: updatedTasks });
      addToHistory(updatedTasks);
      
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load sample tasks');
    } finally {
      setLoading(false);
    }
  };

  const value: TaskContextValue = {
    tasks,
    filter,
    query,
    filteredTasks,
    loading,
    error,
    addTask,
    toggleTask,
    deleteTask,
    restoreTask,
    setFilter,
    setQuery,
    loadSampleTasks,
    undo,
    redo,
    canUndo,
    canRedo,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}