import React from 'react';

const AIFeedbackPanel = ({ feedback }) => {
  if (!feedback) {
    return (
      <div className="ai-panel">
        <h3>AI Analysis</h3>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Document has not been analyzed yet. Submit the draft to run heuristics.
        </p>
      </div>
    );
  }

  return (
    <div className="ai-panel">
      <h3>AI Analysis Results</h3>
      
      <div className={`score-display ${feedback.passed ? 'score-pass' : 'score-fail'}`}>
        {feedback.score}/100
      </div>
      
      {feedback.passed ? (
        <p className="score-pass" style={{ fontWeight: 'bold', textAlign: 'center' }}>
          ✓ Meets minimum legal heuristics.
        </p>
      ) : (
        <div>
          <p className="score-fail" style={{ fontWeight: 'bold' }}>
            ✗ Failed. Address the following gaps:
          </p>
          <ul className="missing-words">
            {feedback.missingKeywords.map((word, index) => (
              <li key={index}>Missing required term: "{word}"</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIFeedbackPanel;