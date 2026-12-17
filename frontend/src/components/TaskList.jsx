import React from 'react';

function formatDeadline(deadline) {
  if (!deadline) return 'No deadline';
  return new Date(deadline).toLocaleDateString();
}

export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return <div className="empty-state">No tasks found.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-card ${task.completed ? 'completed' : ''}`} key={task._id}>
          <div className="task-card-header">
            <h3>{task.title}</h3>
            <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
          </div>
          {task.description && <p className="task-description">{task.description}</p>}
          <p className="deadline">Deadline: {formatDeadline(task.deadline)}</p>
          <div className="task-actions">
            <button type="button" className="secondary" onClick={() => onToggle(task)}>
              {task.completed ? 'Mark pending' : 'Mark complete'}
            </button>
            <button type="button" className="secondary" onClick={() => onEdit(task)}>Edit</button>
            <button type="button" className="danger" onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
