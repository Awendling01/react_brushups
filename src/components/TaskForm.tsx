import { useState } from "react";
import { useTasks } from '../contexts/TaskContext';
import { formStyles, buttonStyles, layoutStyles } from '../styles/theme';

export default function TaskForm() {
  const [text, setText] = useState("");
  const { addTask } = useTasks();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    addTask(trimmed);
    setText("");
  }

  const inputStyle = {
    ...formStyles.input,
    flex: 1,
  };

  const submitButtonStyle = {
    ...buttonStyles.base,
    ...buttonStyles.primary,
    padding: "10px 14px",
  };

  return (
    <form onSubmit={handleSubmit} style={layoutStyles.flexRow}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task…"
        style={inputStyle}
      />
      <button type="submit" style={submitButtonStyle}>
        Add
      </button>
    </form>
  );
}