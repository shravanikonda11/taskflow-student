import React, { useEffect, useState } from 'react';

const emptyTask = {
  title: '',
  description: '',
  priority: 'Medium',
  deadline: ''
};

export default function TaskForm({ editingTask, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    if (!editingTask) {
      setForm(emptyTask);
      return;
    }
    setForm({
      title: editingTask.title || '',
      description: editingTask.description || '',
      priority: editingTask.priority || 'Medium',
      deadline: editingTask.deadline ? new Date(editingTask.deadline).toISOString().slice(0, 10) : ''
    });
  }, [editingTask]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  return (
    <form className="task-form" onSubmit={(event) => { event.preventDefault(); onSubmit(form); }}>
      <h2>{editingTask ? 'Edit task' : 'Add a new task'}</h2>
      <label>
        Title
        <input name="title" value={form.title} onChange={updateField} maxLength="120" required />
      </label>
      <label>
        Description
        <textarea name="description" value={form.description} onChange={updateField} maxLength="2000" />
      </label>
      <div className="form-row">
        <label>
          Priority
          <select name="priority" value={form.priority} onChange={updateField}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label>
          Deadline
          <input name="deadline" type="date" value={form.deadline} onChange={updateField} />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="primary">{editingTask ? 'Save changes' : 'Add task'}</button>
        {editingTask && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
