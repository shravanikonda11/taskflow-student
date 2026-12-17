import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskDashboard from './TaskDashboard';

describe('TaskDashboard', () => {
  it('renders task statistics', () => {
    render(<TaskDashboard stats={{ total: 8, completed: 3, pending: 5, high: 2, overdue: 1 }} />);

    expect(screen.getByText('Total').nextElementSibling).toHaveTextContent('8');
    expect(screen.getByText('Completed').nextElementSibling).toHaveTextContent('3');
    expect(screen.getByText('Overdue').nextElementSibling).toHaveTextContent('1');
  });
});
