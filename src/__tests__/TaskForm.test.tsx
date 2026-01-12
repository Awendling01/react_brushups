import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TaskProvider } from '../contexts/TaskContext';
import TaskForm from '../components/TaskForm';

function renderWithProviders(component: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <TaskProvider>
        {component}
      </TaskProvider>
    </QueryClientProvider>
  );
}

describe('TaskForm', () => {
  it('renders input and button', () => {
    renderWithProviders(<TaskForm />);
    
    expect(screen.getByPlaceholderText('Add a task…')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  it('allows adding a new task', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TaskForm />);
    
    const input = screen.getByPlaceholderText('Add a task…');
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Test task');
    await user.click(addButton);
    
    expect(input).toHaveValue('');
  });

  it('does not add empty tasks', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TaskForm />);
    
    const input = screen.getByPlaceholderText('Add a task…');
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.click(addButton);
    
    expect(input).toHaveValue('');
  });
});