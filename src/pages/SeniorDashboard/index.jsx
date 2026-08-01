import React from 'react';
import CaseCreationForm from './CaseCreationForm';
import ReviewQueue from './ReviewQueue';
import ApprovedCases from './ApprovedCases'; 
import '../../styles/SeniorDashboard.css';

const SeniorDashboard = () => {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-header">Senior Partner Dashboard</h2>
      
      
      <div className="dashboard-grid">
        <CaseCreationForm />
        <ReviewQueue />
      </div>

      <ApprovedCases /> 
      
    </div>
  );
};

export default SeniorDashboard;