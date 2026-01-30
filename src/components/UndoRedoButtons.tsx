import { useState, useEffect } from 'react';
import { useTasks } from '../contexts/TaskContext';
import { buttonStyles, layoutStyles } from '../styles/theme';
import { TIMINGS } from '../constants';

export default function UndoRedoButtons() {
  const { undo, redo, canUndo, canRedo } = useTasks();
  const [showRedo, setShowRedo] = useState(false);

  // Show redo button when canRedo becomes true
  useEffect(() => {
    if (canRedo) {
      setShowRedo(true);
    } else {
      setShowRedo(false);
    }
  }, [canRedo]);

  // Hide redo button after auto-hide timeout
  useEffect(() => {
    if (showRedo && canRedo) {
      const timer = setTimeout(() => {
        setShowRedo(false);
      }, TIMINGS.REDO_AUTO_HIDE);

      return () => clearTimeout(timer);
    }
  }, [showRedo, canRedo]);

  // Reset timer when user interacts (undo/redo)
  const handleUndo = () => {
    undo();
    // If redo becomes available after undo, reset the timer
    if (canRedo) {
      setShowRedo(true);
    }
  };

  const handleRedo = () => {
    redo();
    setShowRedo(false); // Hide immediately after use
  };

  // Only render if there are actions to undo or redo to show
  if (!canUndo && !showRedo) {
    return null;
  }

  const undoButtonStyle = {
    ...buttonStyles.base,
    ...buttonStyles.primary,
  };

  return (
    <div style={layoutStyles.flexRow}>
      {canUndo && (
        <button
          onClick={handleUndo}
          style={undoButtonStyle}
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>
      )}
      {showRedo && canRedo && (
        <button
          onClick={handleRedo}
          style={undoButtonStyle}
          title="Redo (Ctrl+Y) - Auto-hide in 5s"
        >
          ↷ Redo
        </button>
      )}
    </div>
  );
}