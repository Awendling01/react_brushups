/**
 * MAIN APP COMPONENT - Application Architecture & Entry Point
 * 
 * This is the root component that demonstrates advanced React patterns and 
 * architectural decisions. It showcases a production-ready React application
 * with modern patterns and best practices.
 * 
 * ARCHITECTURAL PATTERNS DEMONSTRATED:
 * 
 * 1. PROVIDER PATTERN: 
 *    - QueryClientProvider: Server state management (TanStack Query)
 *    - TaskProvider: Client state management (Context + useReducer)
 *    - ErrorBoundary: Error isolation and graceful failure handling
 * 
 * 2. COMPONENT COMPOSITION:
 *    - Small, focused components with single responsibilities
 *    - Clear component hierarchy and data flow
 *    - Separation of concerns (layout vs. business logic vs. styling)
 * 
 * 3. PERFORMANCE PATTERNS:
 *    - React.Suspense for code splitting and loading states
 *    - Skeleton loading to improve perceived performance
 *    - Query caching to reduce API calls
 * 
 * 4. ACCESSIBILITY PATTERNS:
 *    - Keyboard shortcuts (Ctrl+Z, Ctrl+Y)
 *    - Semantic HTML structure
 *    - ARIA labels and proper focus management
 * 
 * 5. USER EXPERIENCE PATTERNS:
 *    - Optimistic updates (immediate UI feedback)
 *    - Loading states and error boundaries
 *    - Undo/redo with smart auto-hide behavior
 * 
 * COMPONENT HIERARCHY:
 * App
 * ├── QueryClientProvider (server state)
 * │   └── ErrorBoundary (error isolation)
 * │       └── TaskProvider (client state)
 * │           └── AppContent (main UI)
 * │               ├── Header
 * │               ├── TaskForm
 * │               ├── TaskFilters
 * │               ├── Action Bar (UndoRedoButtons + LoadSampleButton + StatusBar)
 * │               └── ErrorBoundary > Suspense > TaskList
 */

import { Suspense, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TaskProvider, useTasks } from './contexts/TaskContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TaskListSkeleton } from './components/TaskListSkeleton';
import { layoutStyles } from './styles/theme';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import StatusBar from './components/StatusBar';
import UndoRedoButtons from './components/UndoRedoButtons';
import LoadSampleButton from './components/LoadSampleButton';

/**
 * TANSTACK QUERY CLIENT CONFIGURATION
 * 
 * Configures caching and garbage collection for server state management.
 * These settings balance performance with data freshness:
 * 
 * - staleTime: How long data is considered "fresh" (5 minutes)
 *   During this time, no refetch occurs even on component remount
 * 
 * - gcTime: How long unused data stays in memory (10 minutes)  
 *   After this time, unused queries are garbage collected
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // Data fresh for 5 minutes
      gcTime: 10 * 60 * 1000,   // Cleanup unused queries after 10 minutes
    },
  },
});

/**
 * APP CONTENT COMPONENT - Main UI Logic & Keyboard Shortcuts
 * 
 * This component handles the core application UI and global keyboard shortcuts.
 * It must be inside TaskProvider to access the task context.
 * 
 * KEYBOARD ACCESSIBILITY:
 * - Ctrl+Z / Cmd+Z: Undo last action
 * - Ctrl+Y / Cmd+Y: Redo last undone action  
 * - Ctrl+Shift+Z / Cmd+Shift+Z: Alternative redo (common in design apps)
 * 
 * LAYOUT STRUCTURE:
 * - Full-screen centered layout with card container
 * - Header with app title and feature showcase
 * - Task input form
 * - Filter and search controls
 * - Action toolbar (undo/redo, sample data, status)
 * - Task list with error boundary and suspense
 */
function AppContent() {
  // Get undo/redo functions from task context
  const { undo, redo } = useTasks();

  // GLOBAL KEYBOARD SHORTCUTS: Standard undo/redo patterns
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Ctrl+Z or Cmd+Z (without Shift) = Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();  // Prevent browser default behavior
        undo();
      } 
      // Ctrl+Y, Cmd+Y, or Ctrl+Shift+Z, Cmd+Shift+Z = Redo
      else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();  // Prevent browser default behavior
        redo();
      }
    }

    // Add global keyboard listener
    document.addEventListener('keydown', handleKeyDown);
    
    // Cleanup function: remove listener on component unmount
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);  // Re-run if undo/redo functions change

  return (
    <main style={layoutStyles.centeredMain}>
      <div style={layoutStyles.card}>
        {/* APP HEADER: Title and feature showcase */}
        <Header
          title="React Brushups"
          subtitle="Advanced React • TypeScript • Context+Reducer • Custom Hooks • Undo/Redo • Debounced Search • Error Boundaries • TanStack Query"
        />
        
        {/* TASK INPUT: Add new tasks */}
        <TaskForm />
        
        {/* SEARCH & FILTER: Find and organize tasks */}
        <TaskFilters />
        
        {/* ACTION TOOLBAR: Undo/redo, sample data, and status */}
        <div style={layoutStyles.flexRowSpaceBetween}>
          <div style={layoutStyles.flexRow}>
            <UndoRedoButtons />      {/* Undo/redo with auto-hide */}
            <LoadSampleButton />     {/* Load sample tasks from API */}
          </div>
          <StatusBar />              {/* Task count and filter status */}
        </div>
        
        {/* TASK LIST: Error boundary protects against crashes, Suspense handles loading */}
        <ErrorBoundary>
          <Suspense fallback={<TaskListSkeleton />}>
            <TaskList />
          </Suspense>
        </ErrorBoundary>
      </div>
    </main>
  );
}

/**
 * ROOT APP COMPONENT - Provider Hierarchy Setup
 * 
 * This component sets up the provider hierarchy that wraps the entire application.
 * The order of providers matters - each provider makes its context available to
 * components inside it.
 * 
 * PROVIDER HIERARCHY (outside to inside):
 * 1. QueryClientProvider: Makes TanStack Query available throughout the app
 * 2. ErrorBoundary: Catches JavaScript errors in the React tree
 * 3. TaskProvider: Makes task state and operations available
 * 4. AppContent: The actual application UI and logic
 * 
 * WHY THIS STRUCTURE:
 * - QueryClient needs to be at the top for server state management
 * - ErrorBoundary catches errors from TaskProvider and AppContent  
 * - TaskProvider needs to be inside ErrorBoundary for error isolation
 * - AppContent needs access to task context, so it's inside TaskProvider
 */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <TaskProvider>
          <AppContent />
        </TaskProvider>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}