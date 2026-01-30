import { useTasks } from '../contexts/TaskContext';
import { buttonStyles } from '../styles/theme';
import { COLORS } from '../constants';

export default function LoadSampleButton() {
  const { loadSampleTasks, loading, error } = useTasks();

  const buttonStyle = {
    ...buttonStyles.base,
    ...(loading ? buttonStyles.disabled : buttonStyles.primary),
  };

  const errorStyle = {
    color: COLORS.ERROR,
    margin: "4px 0 0 0",
    fontSize: 12,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <button
        onClick={loadSampleTasks}
        disabled={loading}
        style={buttonStyle}
      >
        {loading ? "Loading..." : "Load Sample"}
      </button>
      {error && (
        <p style={errorStyle}>{error}</p>
      )}
    </div>
  );
}