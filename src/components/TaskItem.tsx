/**
 * TASK ITEM COMPONENT - Individual Task Display & Interaction
 * 
 * This component represents a single task in the list and handles all
 * task-specific interactions. It demonstrates several React best practices:
 * 
 * 1. CONTROLLED COMPONENTS: The checkbox is controlled by React state
 * 2. CONDITIONAL RENDERING: Different buttons based on task state
 * 3. EVENT HANDLING: onClick handlers for user interactions
 * 4. ACCESSIBILITY: ARIA labels for screen readers
 * 5. VISUAL STATE: Different styling based on task properties
 * 6. REACT.MEMO OPTIMIZATION: Prevents unnecessary re-renders
 * 
 * COMPONENT STRUCTURE:
 * [✓ Checkbox] [Task Text                    ] [Delete/Restore Button]
 * 
 * VISUAL STATES:
 * - Normal: Black text, enabled checkbox, delete button
 * - Completed: Strikethrough text, checked checkbox, delete button
 * - Deleted: Faded appearance, disabled checkbox, restore button
 * 
 * PERFORMANCE:
 * Wrapped in React.memo() to prevent re-rendering when parent updates
 * but this specific task hasn't changed. Critical for large task lists.
 */

import { useTasks } from '../contexts/TaskContext';
import { taskStyles, buttonStyles } from '../styles/theme';
import type { Task } from '../types/index';
import { memo } from 'react';

interface TaskItemProps {
  task: Task;  // The task data to display and interact with
}

/**
 * TaskItem Component - Renders individual task with all interactions
 * 
 * RESPONSIBILITIES:
 * - Display task text with appropriate visual state
 * - Handle checkbox toggle for completion
 * - Show delete button for active tasks
 * - Show restore button for deleted tasks  
 * - Apply accessibility attributes
 * - Use consistent styling from theme system
 */
function TaskItem({ task }: TaskItemProps) {
  // Get task manipulation functions from global context
  const { toggleTask, deleteTask, restoreTask } = useTasks();

  // DYNAMIC STYLING: Combine base styles with conditional state styles
  const itemStyle = {
    ...taskStyles.item,                           // Base layout styles
    ...(task.deleted && taskStyles.deletedItem),  // Add faded deleted appearance
  };

  const textStyle = {
    ...taskStyles.text,                            // Base text container styles
    ...(task.done && taskStyles.strikethrough),   // Add strikethrough for completed
    ...(task.deleted && taskStyles.deletedText),  // Add muted color for deleted
  };

  const deleteButtonStyle = {
    ...buttonStyles.base,     // Base button foundation
    ...buttonStyles.danger,   // Red danger styling
  };

  const restoreButtonStyle = {
    ...buttonStyles.base,     // Base button foundation  
    ...buttonStyles.success,  // Green success styling
  };

  return (
    <li style={itemStyle}>
      {/* CONTROLLED CHECKBOX: React manages the checked state */}
      <input
        type="checkbox"
        checked={task.done}                       // State drives UI
        onChange={() => toggleTask(task.id)}      // UI changes drive state
        aria-label={`Toggle ${task.text}`}       // Accessibility for screen readers
        disabled={task.deleted}                   // Prevent interaction with deleted tasks
      />

      {/* TASK TEXT: Visual state reflects task status */}
      <span style={textStyle}>
        {task.text}
      </span>

      {/* CONDITIONAL ACTION BUTTON: Different button based on task state */}
      {task.deleted ? (
        // RESTORE BUTTON: For deleted tasks - undo the delete action
        <button onClick={() => restoreTask(task.id)} style={restoreButtonStyle}>
          Restore
        </button>
      ) : (
        // DELETE BUTTON: For active tasks - soft delete (can be undone)
        <button onClick={() => deleteTask(task.id)} style={deleteButtonStyle}>
          Delete
        </button>
      )}
    </li>
  );
}

/**
 * PERFORMANCE OPTIMIZATION: React.memo prevents unnecessary re-renders
 * 
 * Without memo: TaskItem re-renders every time ANY task in the list changes
 * With memo: TaskItem only re-renders when THIS specific task changes
 * 
 * For a list of 100 tasks, this reduces re-renders from 100 to 1 per change.
 */
export default memo(TaskItem);