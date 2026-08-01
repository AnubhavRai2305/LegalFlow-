import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CaseContext } from '../../context/CaseContext';

const ReviewQueue = () => {
  const { cases } = useContext(CaseContext);
  const navigate = useNavigate(); 

  const pendingCases = cases.filter(c => c.status === 'Pending Senior Review');

  return (
    <div className="review-queue">
      <h3>Needs Final Review</h3>
      <p style={{ marginBottom: '20px', color: '#666' }}>Drafts that have passed AI analysis.</p>
      
      {pendingCases.length === 0 ? (
        <p style={{ fontStyle: 'italic', color: '#999' }}>Your queue is currently empty.</p>
      ) : (
        <ul className="queue-list">
          {pendingCases.map((c) => (
            <li key={c.id} className="queue-item">
              <h4>{c.title}</h4>
              <p>Assigned to: {c.assignee}</p>
              <p>Deadline: {c.deadline}</p>
              <span className="status-badge">Requires Review</span>
              
              <button 
                onClick={() => navigate(`/draft/${c.id}`)}
                style={{ display: 'block', marginTop: '15px', padding: '8px 12px', cursor: 'pointer', backgroundColor: '#eee', border: '1px solid #ccc', borderRadius: '4px' }}
              >
                Open Draft
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReviewQueue;