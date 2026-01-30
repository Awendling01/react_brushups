export interface Task {
  id: string;
  text: string;
  done: boolean;
  deleted?: boolean;
  sourceId?: number; // From API
  createdAt: number;
}

export type TaskFilter = 'all' | 'active' | 'done' | 'deleted';

export interface TaskContextValue {
  tasks: Task[];
  filter: TaskFilter;
  query: string;
  filteredTasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  restoreTask: (id: string) => void;
  setFilter: (filter: TaskFilter) => void;
  setQuery: (query: string) => void;
  loadSampleTasks: () => Promise<void>;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export interface HistoryState {
  tasks: Task[];
  timestamp: number;
}

export type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'RESTORE_TASK'; payload: string }
  | { type: 'LOAD_SAMPLE_START' }
  | { type: 'LOAD_SAMPLE_SUCCESS'; payload: Task[] }
  | { type: 'LOAD_SAMPLE_ERROR'; payload: string };