import React, { useState, useEffect } from 'react';
import { Check, Trash2, Plus } from 'lucide-react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('dashboard-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [
      { id: '1', text: 'Review project requirements', completed: true },
      { id: '2', text: 'Design database schema', completed: false },
      { id: '3', text: 'Setup CI/CD pipeline', completed: false },
      { id: '4', text: 'Write unit tests for auth module', completed: false },
    ];
  });
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    localStorage.setItem('dashboard-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([
      { id: Date.now().toString(), text: newTask.trim(), completed: false },
      ...tasks,
    ]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const pending = tasks.filter((t) => !t.completed).length;
  const done = tasks.filter((t) => t.completed).length;

  return (
    <div className="card">
      <div className="card-header">
        <h3>Daily Tasks</h3>
        <div className="header-badges">
          <span className="badge badge-pending">{pending} pending</span>
          <span className="badge badge-done">{done} done</span>
        </div>
      </div>

      <form onSubmit={addTask} className="add-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" className="btn-add">
          <Plus size={18} />
        </button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <button
              className={`checkbox ${task.completed ? 'checked' : ''}`}
              onClick={() => toggleTask(task.id)}
            >
              {task.completed && <Check size={14} />}
            </button>
            <span className="task-text">{task.text}</span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              <Trash2 size={15} />
            </button>
          </li>
        ))}
        {tasks.length === 0 && (
          <div className="empty-state">No tasks yet — add one above!</div>
        )}
      </ul>
    </div>
  );
};

export default TaskList;
