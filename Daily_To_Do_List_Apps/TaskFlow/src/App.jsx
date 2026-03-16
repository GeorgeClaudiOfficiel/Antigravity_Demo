import React, { useState, useEffect } from 'react';
import './index.css';
import './components.css';
import TaskItem from './components/TaskItem';
import AddTaskModal from './components/AddTaskModal';

function App() {
  const currentDate = new Date();
  
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow-tasks');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: 1, title: 'Morning Workout', reminderTime: '07:00', completed: true },
      { id: 2, title: 'Review PRs', reminderTime: '10:00', completed: false },
      { id: 3, title: 'Design Sync', reminderTime: '14:30', completed: false }
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    
    // Simple smart reminder visual check (just as a proof of concept)
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      tasks.forEach(task => {
        if (!task.completed && task.reminderTime === timeString) {
          // Native browser notification for the demo if supported
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(`Reminder: ${task.title}`);
          }
        }
      });
    }, 60000); // check every minute

    return () => clearInterval(interval);
  }, [tasks]);

  const toggleTaskComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
    setIsModalOpen(false);
    
    // Request notification permission if they add a reminder
    if (newTask.reminderTime && "Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  };
  
  return (
    <div className="mobile-container glass">
      <header className="app-header">
        <div className="header-info">
          <h1>Good Day!</h1>
          <p>Here's your TaskFlow.</p>
        </div>
        <div className="date-badge">
          <span>{currentDate.getDate()}</span>
          <small>{currentDate.toLocaleString('default', { month: 'short' })}</small>
        </div>
      </header>
      
      <main className="task-list">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onComplete={toggleTaskComplete} 
              onDelete={deleteTask} 
            />
          ))
        ) : (
          <div style={{color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem'}}>
            Your task list is empty. Add a new task!
          </div>
        )}
      </main>

      <button className="fab" aria-label="Add Task" onClick={() => setIsModalOpen(true)}>
        +
      </button>

      <AddTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={addTask} 
      />
    </div>
  );
}

export default App;
