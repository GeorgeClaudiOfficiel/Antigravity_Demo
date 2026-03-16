import React from 'react';

function TaskItem({ task, onComplete, onDelete }) {
  return (
    <div className={`task-item glass ${task.completed ? 'completed' : ''}`}>
      <div className="task-content" onClick={() => onComplete(task.id)}>
        <div className={`checkbox ${task.completed ? 'checked' : ''}`}>
          {task.completed && 
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          }
        </div>
        <div className="task-details">
          <h3 className="task-title">{task.title}</h3>
          {task.reminderTime && (
            <div className="task-time">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>{task.reminderTime}</span>
            </div>
          )}
        </div>
      </div>
      <button className="delete-btn" onClick={() => onDelete(task.id)} aria-label="Delete Task">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  );
}

export default TaskItem;
