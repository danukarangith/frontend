import React from "react";

interface Task {
  id?: number;
  title: string;
  description: string;
  assignedTo: string;
  completed: boolean;
}

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskList: React.FC<Props> = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <>
        <style>{`
          .empty-state-container {
            width: 100%;
            max-width: 680px;
            margin: 0 auto;
          }

          .empty-state-card {
            background: linear-gradient(135deg, #f0f4ff 0%, #f5f3ff 50%, #fdf2f8 100%);
            border: 3px dashed #c7d2fe;
            border-radius: 24px;
            padding: 4rem 2rem;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .empty-state-card::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%);
            animation: shimmer 3s infinite;
          }

          @keyframes shimmer {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(10%, 10%); }
          }

          .empty-icon-wrapper {
            width: 96px;
            height: 96px;
            margin: 0 auto 1.5rem;
            background: linear-gradient(135deg, #818cf8 0%, #c084fc 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 20px 40px rgba(129, 140, 248, 0.3);
            position: relative;
            animation: float 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }

          .empty-icon {
            width: 48px;
            height: 48px;
            stroke: white;
            fill: none;
            stroke-width: 2;
          }

          .empty-title {
            font-size: 1.875rem;
            font-weight: 700;
            color: #374151;
            margin: 0 0 0.75rem;
            position: relative;
          }

          .empty-description {
            color: #6b7280;
            font-size: 1.125rem;
            margin: 0;
            position: relative;
          }
        `}</style>
        
        <div className="empty-state-container">
          <div className="empty-state-card">
            <div className="empty-icon-wrapper">
              <svg className="empty-icon" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="empty-title">No Tasks Yet</h3>
            <p className="empty-description">Create your first task to get started on your productivity journey!</p>
          </div>
        </div>
      </>
    );
  }

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = (completedCount / tasks.length) * 100;

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .task-list-container {
          width: 100%;
          max-width: 680px;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }

        .stats-header {
          margin-bottom: 1.5rem;
          background: white;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.1);
          padding: 1.75rem;
        }

        .stats-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          gap: 1.5rem;
        }

        .stats-title-section {
          flex: 1;
          min-width: 0;
        }

        .stats-title-wrapper {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .title-icon-badge {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
        }

        .title-icon {
          width: 24px;
          height: 24px;
          stroke: white;
          fill: none;
          stroke-width: 2.5;
        }

        .stats-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
          letter-spacing: -0.025em;
        }

        .stats-subtitle {
          color: #6b7280;
          margin: 0;
          font-size: 0.9375rem;
        }

        .stats-badges {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .stat-badge {
          text-align: center;
          padding: 0.75rem 1rem;
          border-radius: 14px;
          min-width: 75px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease;
        }

        .stat-badge:hover {
          transform: translateY(-2px);
        }

        .stat-badge-total {
          background: linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%);
        }

        .stat-badge-done {
          background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
        }

        .stat-badge-pending {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        }

        .stat-number {
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0;
        }

        .stat-number-total { color: #3b82f6; }
        .stat-number-done { color: #059669; }
        .stat-number-pending { color: #d97706; }

        .stat-label {
          font-size: 0.75rem;
          font-weight: 600;
          margin: 0.25rem 0 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-label-total { color: #60a5fa; }
        .stat-label-done { color: #34d399; }
        .stat-label-pending { color: #fbbf24; }

        .progress-section {
          margin-top: 1.5rem;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .progress-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #4b5563;
        }

        .progress-percentage {
          font-size: 1rem;
          font-weight: 700;
          color: #667eea;
        }

        .progress-bar-container {
          width: 100%;
          height: 14px;
          background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
          position: relative;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #ec4899 100%);
          border-radius: 20px;
          transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .progress-bar-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmerProgress 2s infinite;
        }

        @keyframes shimmerProgress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .tasks-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .task-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
          border: 1px solid #f3f4f6;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .task-card:hover {
          box-shadow: 0 20px 60px rgba(102, 126, 234, 0.15);
          border-color: #c7d2fe;
          transform: translateY(-3px);
        }

        .task-card-inner {
          padding: 1.75rem;
        }

        .task-main {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
        }

        .task-status-icon {
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .status-badge-icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .status-badge-completed {
          background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        }

        .status-badge-pending {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }

        .status-icon {
          width: 28px;
          height: 28px;
          stroke: white;
          fill: none;
        }

        .status-icon-completed {
          stroke-width: 3;
        }

        .status-icon-pending {
          stroke-width: 2;
        }

        .task-content {
          flex: 1;
          min-width: 0;
        }

        .task-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.25rem;
          margin-bottom: 1rem;
        }

        .task-title-section {
          flex: 1;
          min-width: 0;
        }

        .task-title {
          font-size: 1.375rem;
          font-weight: 700;
          margin: 0 0 0.75rem;
          line-height: 1.4;
          letter-spacing: -0.025em;
        }

        .task-title-active {
          color: #1f2937;
        }

        .task-title-completed {
          color: #9ca3af;
          text-decoration: line-through;
          text-decoration-thickness: 2px;
        }

        .task-description {
          color: #6b7280;
          font-size: 0.9375rem;
          line-height: 1.7;
          margin: 0 0 1.25rem;
        }

        .task-status-badge {
          padding: 0.625rem 1.125rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.875rem;
          white-space: nowrap;
          flex-shrink: 0;
          border: 2px solid;
        }

        .status-badge-completed-style {
          background: #d1fae5;
          color: #047857;
          border-color: #6ee7b7;
        }

        .status-badge-pending-style {
          background: #fef3c7;
          color: #b45309;
          border-color: #fcd34d;
        }

        .task-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          margin-top: 1.25rem;
          flex-wrap: wrap;
        }

        .assignee-section {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .assignee-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9375rem;
          color: white;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
          flex-shrink: 0;
        }

        .assignee-avatar-assigned {
          background: linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #f43f5e 100%);
        }

        .assignee-info {
          display: flex;
          flex-direction: column;
          gap: 0.125rem;
        }

        .assignee-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: #9ca3af;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .assignee-name {
          font-size: 0.9375rem;
          font-weight: 700;
          color: #374151;
        }

        .unassigned-section {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          color: #9ca3af;
        }

        .unassigned-icon {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
        }

        .unassigned-text {
          font-size: 0.9375rem;
          font-weight: 500;
        }

        .action-buttons {
          display: flex;
          gap: 0.625rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.875rem;
          color: white;
          cursor: pointer;
          outline: none;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .action-btn:active {
          transform: translateY(0);
        }

        .btn-edit {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .btn-edit:hover {
          background: linear-gradient(135deg, #5568d3 0%, #653a8b 100%);
        }

        .btn-delete {
          background: linear-gradient(135deg, #ef4444 0%, #f43f5e 100%);
        }

        .btn-delete:hover {
          background: linear-gradient(135deg, #dc2626 0%, #e11d48 100%);
        }

        .btn-icon {
          width: 16px;
          height: 16px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2.5;
        }

        @media (max-width: 768px) {
          .stats-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .stats-badges {
            width: 100%;
            justify-content: space-between;
          }

          .stat-badge {
            flex: 1;
            min-width: 70px;
          }

          .task-header {
            flex-direction: column;
            gap: 1rem;
          }

          .task-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .action-buttons {
            width: 100%;
          }

          .action-btn {
            flex: 1;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .stats-header {
            padding: 1.25rem;
          }

          .task-card-inner {
            padding: 1.25rem;
          }

          .stats-title {
            font-size: 1.5rem;
          }

          .task-title {
            font-size: 1.125rem;
          }
        }
      `}</style>

      <div className="task-list-container">
        
        <div className="stats-header">
          <div className="stats-top">
            <div className="stats-title-section">
              <div className="stats-title-wrapper">
                <div className="title-icon-badge">
                  <svg className="title-icon" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </div>
                <h2 className="stats-title">Task List</h2>
              </div>
              <p className="stats-subtitle">
                {completedCount} of {tasks.length} tasks completed
              </p>
            </div>
            
            <div className="stats-badges">
              <div className="stat-badge stat-badge-total">
                <div className="stat-number stat-number-total">{tasks.length}</div>
                <div className="stat-label stat-label-total">Total</div>
              </div>
              <div className="stat-badge stat-badge-done">
                <div className="stat-number stat-number-done">{completedCount}</div>
                <div className="stat-label stat-label-done">Done</div>
              </div>
              <div className="stat-badge stat-badge-pending">
                <div className="stat-number stat-number-pending">{tasks.length - completedCount}</div>
                <div className="stat-label stat-label-pending">Pending</div>
              </div>
            </div>
          </div>
          
           
          <div className="progress-section">
            <div className="progress-header">
              <span className="progress-label">Overall Progress</span>
              <span className="progress-percentage">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        
        <div className="tasks-grid">
          {tasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-card-inner">
                <div className="task-main">
                   
                  <div className="task-status-icon">
                    <div className={`status-badge-icon ${
                      task.completed ? 'status-badge-completed' : 'status-badge-pending'
                    }`}>
                      {task.completed ? (
                        <svg className="status-icon status-icon-completed" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="status-icon status-icon-pending" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                  </div>

                   
                  <div className="task-content">
                    <div className="task-header">
                      <div className="task-title-section">
                        <h3 className={`task-title ${
                          task.completed ? 'task-title-completed' : 'task-title-active'
                        }`}>
                          {task.title}
                        </h3>
                        
                        {task.description && (
                          <p className="task-description">
                            {task.description}
                          </p>
                        )}
                      </div>

                       
                      <div className={`task-status-badge ${
                        task.completed
                          ? 'status-badge-completed-style'
                          : 'status-badge-pending-style'
                      }`}>
                        {task.completed ? '✓ Completed' : '⏱ In Progress'}
                      </div>
                    </div>

                    
                    <div className="task-footer">
                      {task.assignedTo ? (
                        <div className="assignee-section">
                          <div className="assignee-avatar assignee-avatar-assigned">
                            {task.assignedTo.charAt(0).toUpperCase()}
                          </div>
                          <div className="assignee-info">
                            <div className="assignee-label">Assigned to</div>
                            <div className="assignee-name">{task.assignedTo}</div>
                          </div>
                        </div>
                      ) : (
                        <div className="unassigned-section">
                          <svg className="unassigned-icon" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span className="unassigned-text">Unassigned</span>
                        </div>
                      )}

                      
                      <div className="action-buttons">
                        <button
                          onClick={() => onEdit(task)}
                          className="action-btn btn-edit"
                        >
                          <svg className="btn-icon" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(task.id!)}
                          className="action-btn btn-delete"
                        >
                          <svg className="btn-icon" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TaskList;