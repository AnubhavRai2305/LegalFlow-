import React, { useContext } from 'react';
import TaskList from './TaskList';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/JuniorDashboard.css';

const JuniorDashboard = () => {
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="junior-dashboard">
      <h2 className="dashboard-header">Welcome back, {currentUser?.name || 'Junior Lawyer'}</h2>
      <p className="dashboard-subtitle">Here are your active case assignments.</p>
      
      <TaskList />
    </div>
  );
};

export default JuniorDashboard;