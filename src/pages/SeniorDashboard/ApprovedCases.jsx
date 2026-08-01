import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CaseContext } from '../../context/CaseContext';

const ApprovedCases = () => {
  const { cases } = useContext(CaseContext);
  const navigate = useNavigate();

  const approvedCases = cases.filter(c => c.status === 'Approved');

  if (approvedCases.length === 0) {
    return null; 
  }

  return (
    <div className="approved-section">
      <h3>Closed & Approved Cases</h3>
      <p style={{ color: '#666', marginTop: '5px' }}>Historical ledger of finalized documents.</p>
      
      <div className="approved-grid">
        {approvedCases.map(c => (
          <div key={c.id} className="approved-card">
            <h4>{c.title}</h4>
            <p><strong>Completed by:</strong> {c.assignee}</p>
            <p><strong>Original Deadline:</strong> {c.deadline}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
              <span className="badge-success">Approved</span>
              
              <button 
                onClick={() => navigate(`/draft/${c.id}`)}
                style={{ padding: '6px 10px', fontSize: '12px', cursor: 'pointer', backgroundColor: '#eee', border: '1px solid #ccc', borderRadius: '4px' }}
              >
                View Record
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApprovedCases;