import React, { useState, useEffect } from "react";

interface Task {
  title: string;
  description: string;
  assignedTo: string;
  completed: boolean;
}

interface Props {
  onSubmit: (task: Task) => void;
  editingTask?: Task | null;
}

const TaskForm: React.FC<Props> = ({ onSubmit, editingTask }) => {
  const [task, setTask] = useState<Task>({
    title: "",
    description: "",
    assignedTo: "",
    completed: false,
  });

  useEffect(() => {
    if (editingTask) setTask(editingTask);
  }, [editingTask]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setTask({ ...task, [name]: newValue });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(task);
    setTask({ title: "", description: "", assignedTo: "", completed: false });
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .task-form-container {
          width: 100%;
          max-width: 680px;
          margin: 0 auto 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .task-form-card {
          background: #ffffff;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
          overflow: hidden;
          border: 1px solid rgba(99, 102, 241, 0.1);
          transition: all 0.3s ease;
        }

        .task-form-card:hover {
          box-shadow: 0 30px 80px rgba(99, 102, 241, 0.15);
          transform: translateY(-2px);
        }

        .form-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2.5rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .form-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" stroke-width="0.5" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
          opacity: 0.3;
        }

        .header-content {
          position: relative;
          z-index: 1;
        }

        .header-icon {
          width: 56px;
          height: 56px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .header-icon svg {
          width: 28px;
          height: 28px;
          stroke: white;
          fill: none;
          stroke-width: 2.5;
        }

        .form-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: white;
          margin: 0 0 0.5rem;
          letter-spacing: -0.025em;
        }

        .form-subtitle {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.9375rem;
          margin: 0;
          font-weight: 400;
        }

        .form-body {
          padding: 2.5rem 2rem;
        }

        .form-group {
          margin-bottom: 1.75rem;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 0.625rem;
        }

        .label-icon {
          width: 18px;
          height: 18px;
          stroke-width: 2.5;
        }

        .icon-primary { stroke: #667eea; }
        .icon-secondary { stroke: #764ba2; }
        .icon-tertiary { stroke: #ec4899; }

        .required-mark {
          color: #ef4444;
          font-weight: 700;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 0.875rem 1.125rem;
          font-size: 0.9375rem;
          color: #1f2937;
          background: #f9fafb;
          border: 2px solid #e5e7eb;
          border-radius: 14px;
          outline: none;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: #9ca3af;
        }

        .form-input:focus,
        .form-textarea:focus {
          background: white;
          border-color: #667eea;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 110px;
          line-height: 1.6;
        }

        .checkbox-container {
          background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
          border: 2px solid #e5e7eb;
          border-radius: 16px;
          padding: 1.25rem;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .checkbox-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .checkbox-container:hover {
          border-color: #667eea;
          transform: translateY(-1px);
        }

        .checkbox-container:hover::before {
          opacity: 1;
        }

        .checkbox-wrapper {
          position: relative;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .form-checkbox {
          width: 24px;
          height: 24px;
          cursor: pointer;
          appearance: none;
          background: white;
          border: 2.5px solid #d1d5db;
          border-radius: 8px;
          outline: none;
          transition: all 0.2s ease;
          position: relative;
        }

        .form-checkbox:checked {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #667eea;
        }

        .form-checkbox:checked::after {
          content: '';
          position: absolute;
          left: 7px;
          top: 3px;
          width: 6px;
          height: 11px;
          border: solid white;
          border-width: 0 2.5px 2.5px 0;
          transform: rotate(45deg);
        }

        .form-checkbox:focus {
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
        }

        .checkbox-label {
          flex: 1;
          cursor: pointer;
          user-select: none;
        }

        .checkbox-title {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          margin-bottom: 0.375rem;
        }

        .checkbox-text {
          font-size: 0.9375rem;
          font-weight: 600;
          color: #1f2937;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.25rem 0.625rem;
          background: #d1fae5;
          color: #065f46;
          font-size: 0.75rem;
          font-weight: 700;
          border-radius: 12px;
          letter-spacing: 0.025em;
        }

        .checkbox-description {
          font-size: 0.8125rem;
          color: #6b7280;
          margin: 0;
          line-height: 1.5;
        }

        .submit-button {
          width: 100%;
          padding: 1.125rem 1.5rem;
          font-size: 1rem;
          font-weight: 700;
          color: white;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 14px;
          cursor: pointer;
          outline: none;
          transition: all 0.3s ease;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.625rem;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .submit-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
        }

        .submit-button:hover::before {
          opacity: 1;
        }

        .submit-button:active {
          transform: translateY(0);
        }

        .button-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 0.625rem;
        }

        .button-icon {
          width: 20px;
          height: 20px;
          stroke: white;
          fill: none;
          stroke-width: 2.5;
        }

        @media (max-width: 640px) {
          .task-form-card {
            border-radius: 16px;
          }

          .form-header {
            padding: 2rem 1.5rem;
          }

          .form-body {
            padding: 2rem 1.5rem;
          }

          .form-title {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="task-form-container">
        <div className="task-form-card">
          <div className="form-header">
            <div className="header-content">
              <div className="header-icon">
                <svg viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h2 className="form-title">
                {editingTask ? "Update Task" : "Create New Task"}
              </h2>
              <p className="form-subtitle">
                {editingTask ? "Modify task details below" : "Fill in the details to add a new task"}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="form-body">
            <div className="form-group">
              <label className="form-label">
                <svg className="label-icon icon-primary" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                Task Title
                <span className="required-mark">*</span>
              </label>
              <input
                name="title"
                placeholder="Enter a clear and concise task title..."
                value={task.title}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <svg className="label-icon icon-secondary" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                </svg>
                Description
              </label>
              <textarea
                name="description"
                placeholder="Provide additional details about this task..."
                value={task.description}
                onChange={handleChange}
                className="form-textarea"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <svg className="label-icon icon-tertiary" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Assign To
              </label>
              <input
                name="assignedTo"
                placeholder="Enter team member name or email..."
                value={task.assignedTo}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <div className="checkbox-container">
                <div className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    name="completed"
                    checked={task.completed}
                    onChange={handleChange}
                    id="completed-checkbox"
                    className="form-checkbox"
                  />
                </div>
                <label htmlFor="completed-checkbox" className="checkbox-label">
                  <div className="checkbox-title">
                    <span className="checkbox-text">Mark as Completed</span>
                    {task.completed && (
                      <span className="status-badge">✓ Done</span>
                    )}
                  </div>
                  <p className="checkbox-description">
                    Check this if the task has been finished
                  </p>
                </label>
              </div>
            </div>

            <button type="submit" className="submit-button">
              <span className="button-content">
                {editingTask ? (
                  <>
                    <svg className="button-icon" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Update Task
                  </>
                ) : (
                  <>
                    <svg className="button-icon" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Task
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default TaskForm;