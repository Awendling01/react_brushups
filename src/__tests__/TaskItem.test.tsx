import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TaskProvider } from '../contexts/TaskContext';
import TaskItem from '../components/TaskItem';
import type { Task } from '../types';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <TaskProvider>{children}</TaskProvider>
);

const createMockTask = (overrides: Partial<Task> = {}): Task => ({
  id: '1',
  text: 'Test task',
  done: false,
  deleted: false,
  createdAt: Date.now(),
  ...overrides,
});

describe('TaskItem', () => {
  it('renders task text', () => {
    const task = createMockTask({ text: 'Buy groceries' });
    render(
      <TestWrapper>
        <TaskItem task={task} />
      </TestWrapper>
    );
    
    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  });

  it('shows delete button for active tasks', () => {
    const task = createMockTask();
    render(
      <TestWrapper>
        <TaskItem task={task} />
      </TestWrapper>
    );
    
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('shows restore button for deleted tasks', () => {
    const task = createMockTask({ deleted: true });
    render(
      <TestWrapper>
        <TaskItem task={task} />
      </TestWrapper>
    );
    
    expect(screen.getByText('Restore')).toBeInTheDocument();
  });

  it('has proper checkbox state for completed tasks', () => {
    const task = createMockTask({ done: true });
    render(
      <TestWrapper>
        <TaskItem task={task} />
      </TestWrapper>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('disables checkbox for deleted tasks', () => {
    const task = createMockTask({ deleted: true });
    render(
      <TestWrapper>
        <TaskItem task={task} />
      </TestWrapper>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });
});