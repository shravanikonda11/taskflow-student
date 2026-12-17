import React from 'react';

export default function TaskDashboard({ stats }) {
  const items = [
    ['Total', stats.total, 'all'],
    ['Completed', stats.completed, 'completed'],
    ['Pending', stats.pending, 'pending'],
    ['High priority', stats.high, 'high'],
    ['Overdue', stats.overdue, 'overdue']
  ];

  return (
    <section className="dashboard" aria-label="Task statistics">
      {items.map(([label, value, className]) => (
        <div className={`stat-card ${className}`} key={label}>
          <span>{label}</span>
          <strong>{value ?? 0}</strong>
        </div>
      ))}
    </section>
  );
}
