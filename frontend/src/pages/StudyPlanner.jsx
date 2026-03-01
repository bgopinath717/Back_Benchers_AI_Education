import React, { useState } from 'react';
import { Calendar as CalendarIcon, CheckSquare, Plus, Clock } from 'lucide-react';

export default function StudyPlanner() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Read Chapter 4: Cell Biology", completed: false, time: "10:00 AM" },
    { id: 2, text: "Complete Calculus Problem Set", completed: true, time: "2:00 PM" },
    { id: 3, text: "Review History Essay Feedback", completed: false, time: "4:30 PM" }
  ]);
  const [newTask, setNewTask] = useState('');

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, time: "TBD" }]);
      setNewTask('');
    }
  };

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <CalendarIcon size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>Study Planner</h1>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckSquare size={24} color="var(--primary)" /> Today's Tasks
            </h2>
            <div style={{ background: 'var(--success)', color: 'white', padding: '4px 12px', borderRadius: '16px', fontSize: '0.875rem', fontWeight: 'bold' }}>
              {tasks.filter(t => t.completed).length} / {tasks.length}
            </div>
          </div>
          
          <form onSubmit={addTask} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="What do you need to study?" 
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <button type="submit" className="btn-primary" style={{ padding: '0 16px', borderRadius: '8px' }}>
              <Plus size={20} />
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tasks.map(task => (
              <div key={task.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: task.completed ? '#f8fafc' : 'white', border: '1px solid #e2e8f0', borderRadius: '8px', transition: 'var(--transition)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', opacity: task.completed ? 0.6 : 1 }}>
                  <input 
                    type="checkbox" 
                    checked={task.completed} 
                    onChange={() => toggleTask(task.id)} 
                    style={{ width: '20px', height: '20px', accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />
                  <span style={{ textDecoration: task.completed ? 'line-through' : 'none', fontWeight: '500', color: 'var(--text-main)' }}>{task.text}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <Clock size={16} /> {task.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Quick Mock Calendar UI */}
          <h3 style={{ margin: '0 0 24px 0', color: 'var(--text-main)' }}>March 2026</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', width: '100%', textAlign: 'center' }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} style={{ fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '8px' }}>{d}</div>
            ))}
            {[...Array(31)].map((_, i) => (
              <div key={i} style={{ 
                padding: '12px 0', 
                borderRadius: '8px',
                background: i + 1 === 1 ? 'var(--primary)' : 'transparent',
                color: i + 1 === 1 ? 'white' : 'var(--text-main)',
                fontWeight: i + 1 === 1 ? 'bold' : 'normal',
                cursor: 'pointer'
              }}>
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
