import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CaseContext } from '../../context/CaseContext';
import { AuthContext } from '../../context/AuthContext';

const TaskList = () => {
  const { cases } = useContext(CaseContext);
  const { currentUser } = useContext(AuthContext);

  const myTasks = cases.filter(c => 
    c.status === 'Assigned' || c.status === 'Needs Revision'
  );

  if (myTasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>You are all caught up!</h3>
        <p>No active tasks assigned to you right now.</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {myTasks.map(task => (
        <div key={task.id} className="task-card">
          <div>
            <h3 className="task-title">{task.title}</h3>
            <p className="task-deadline">Due: {task.deadline}</p>
            <p className="task-brief">
            
              {task.brief.length > 100 ? `${task.brief.substring(0, 100)}...` : task.brief}
            </p>
          </div>

          <Link to={`/draft/${task.id}`} className="btn-workspace">
            Open Workspace
          </Link>
        </div>
      ))}
    </div>
  );
};

export default TaskList;