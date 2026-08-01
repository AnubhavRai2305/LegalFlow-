import React, { createContext, useState } from 'react';

export const CaseContext = createContext();

export const CaseProvider = ({ children }) => {
  const [cases, setCases] = useState([
    {
      id: '1',
      title: 'Smith vs. Jones Liability',
      brief: 'Draft a basic liability waiver for the upcoming event.',
      assignee: 'Junior Lawyer 1',
      deadline: '2026-06-10',
      status: 'Assigned',
      draftText: '',
      aiFeedback: null
    }
  ]);

  const addCase = (newCaseData) => {
    const newCase = {
      ...newCaseData,
      id: Date.now().toString(),
      status: 'Assigned',
      draftText: '',
      aiFeedback: null
    };
    setCases(prevCases => [...prevCases, newCase]);
  };

  const updateDraft = (caseId, text) => {
    setCases(prevCases => prevCases.map(c => 
      c.id === caseId ? { ...c, draftText: text } : c
    ));
  };

  const updateCaseStatus = (caseId, newStatus, feedback = null) => {
    setCases(prevCases => prevCases.map(c => {
      if (c.id === caseId) {
        return { ...c, status: newStatus, aiFeedback: feedback };
      }
      return c;
    }));
  };

  return (
    <CaseContext.Provider value={{ cases, addCase, updateDraft, updateCaseStatus }}>
      {children}
    </CaseContext.Provider>
  );
};