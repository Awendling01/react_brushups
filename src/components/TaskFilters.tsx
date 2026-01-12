import { useTasks } from '../contexts/TaskContext';
import { formStyles, layoutStyles } from '../styles/theme';
import type { TaskFilter } from '../types/index';

export default function TaskFilters() {
  const { filter, setFilter, query, setQuery } = useTasks();

  const searchInputStyle = {
    ...formStyles.input,
    flex: 1,
    minWidth: 200,
  };

  const selectStyle = {
    ...formStyles.select,
  };

  return (
    <section style={layoutStyles.flexRowSpaceBetween}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search…"
        style={searchInputStyle}
      />
      <label style={layoutStyles.flexRow}>
        Status{" "}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as TaskFilter)}
          style={selectStyle}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="done">Done</option>
          <option value="deleted">Deleted</option>
        </select>
      </label>
    </section>
  );
}