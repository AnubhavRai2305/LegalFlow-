import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CaseContext } from '../../context/CaseContext';
import { AuthContext } from '../../context/AuthContext';
import { analyzeDraft } from '../../utils/mockAiScorer';

import RichTextEditor from '../../components/editor/RichTextEditor';
import AIFeedbackPanel from './AIFeedbackPanel';
import '../../styles/DraftWorkspace.css';

const DraftWorkspace = () => {
  const { caseId } = useParams(); 
  const navigate = useNavigate();
  
  const { cases, updateDraft, updateCaseStatus } = useContext(CaseContext);
  const { userRole } = useContext(AuthContext);

  const activeCase = cases.find(c => c.id === caseId);
  const [localText, setLocalText] = useState('');

  useEffect(() => {
    if (activeCase) {
      setLocalText(activeCase.draftText);
    }
  }, [activeCase]);

  if (!activeCase) {
    return <div style={{ padding: '40px' }}>Case not found!</div>;
  }

  // --- ACTIONS FOR JUNIOR LAWYER ---
  const handleRunAI = () => {
    updateDraft(caseId, localText);
    const result = analyzeDraft(localText);
    
    if (result.passed) {
      updateCaseStatus(caseId, 'Pending Senior Review', result);
    } else {
      updateCaseStatus(caseId, 'Needs Revision', result);
    }
  };

  // --- ACTIONS FOR SENIOR LAWYER ---
  const handleApprove = () => {
    updateCaseStatus(caseId, 'Approved');
    navigate('/dashboard'); 
  };

  const handleReject = () => {
    updateCaseStatus(caseId, 'Needs Revision', { 
      passed: false, 
      score: 0, 
      missingKeywords: ["Senior Lawyer rejected this draft. Please rewrite entirely."] 
    });
    navigate('/dashboard'); 
  };

  const isSenior = userRole === 'senior';

  return (
    <div className="workspace-container">
      <div className="workspace-header">
        <div>
          <h2 style={{ color: '#2c3e50' }}>{activeCase.title}</h2>
          <p style={{ color: '#666', marginTop: '5px' }}>Status: <strong>{activeCase.status}</strong></p>
        </div>
        <button onClick={() => navigate('/dashboard')} className="btn-secondary">
          Back to Dashboard
        </button>
      </div>

      <div className="workspace-main">
      
        <RichTextEditor 
          value={localText} 
          onChange={setLocalText} 
          readOnly={isSenior || activeCase.status === 'Pending Senior Review'} 
        />

        <div className="sidebar-section">
          
          <div className="action-panel">
            <h3>Brief / Instructions</h3>
            <p style={{ fontSize: '14px', color: '#555', marginTop: '10px' }}>
              {activeCase.brief}
            </p>
          </div>

          <AIFeedbackPanel feedback={activeCase.aiFeedback} />

          <div className="action-panel">
            
            {!isSenior && activeCase.status !== 'Pending Senior Review' && (
              <button onClick={handleRunAI} className="btn-primary" style={{ width: '100%' }}>
                Submit for AI Analysis
              </button>
            )}

            {!isSenior && activeCase.status === 'Pending Senior Review' && (
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', marginBottom: '15px' }}>
                  ✓ Draft locked and sent to Senior Lawyer!
                </p>
                <button onClick={() => navigate('/dashboard')} className="btn-secondary" style={{ width: '100%' }}>
                  Return to Dashboard
                </button>
              </div>
            )}

            {isSenior && activeCase.status === 'Pending Senior Review' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button onClick={handleApprove} className="btn-primary" style={{ width: '100%' }}>
                  Approve & Close Case
                </button>
                <button onClick={handleReject} className="btn-secondary" style={{ width: '100%' }}>
                  Reject & Send Back
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default DraftWorkspace;