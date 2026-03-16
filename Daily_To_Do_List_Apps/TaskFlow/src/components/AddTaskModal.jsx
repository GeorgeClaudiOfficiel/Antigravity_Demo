import React, { useState, useEffect } from 'react';

function AddTaskModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [reminderTime, setReminderTime] = useState('');

  // Reset form when opened
  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setReminderTime('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd({
      title: title.trim(),
      reminderTime: reminderTime
    });
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>New Task</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="task-title">What do you need to do?</label>
            <input 
              id="task-title"
              type="text" 
              className="form-input" 
              placeholder="e.g., Buy groceries..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus={isOpen}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="task-time">Remind me at (Optional)</label>
            <input 
              id="task-time"
              type="time" 
              className="form-input" 
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
            />
          </div>
          
          <button type="submit" className="submit-btn" disabled={!title.trim()}>
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTaskModal;
