import React, { useState, useContext } from 'react';
import { CaseContext } from '../../context/CaseContext';

const CaseCreationForm = () => {
  const { addCase } = useContext(CaseContext);
  
  const [formData, setFormData] = useState({
    title: '',
    brief: '',
    assignee: 'Junior Lawyer 1',
    deadline: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.brief || !formData.deadline) {
      alert("Please fill out all fields.");
      return;
    }
    
    addCase(formData);
    
    setFormData({
      title: '',
      brief: '',
      assignee: 'Junior Lawyer 1',
      deadline: ''
    });
    
    alert("Case successfully assigned to Junior!");
  };

  return (
    <div className="creation-form">
      <h3>Assign New Case</h3>
      <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
        <div className="form-group">
          <label>Case Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-input" placeholder="e.g., Smith vs. Jones" />
        </div>
        
        <div className="form-group">
          <label>Case Brief / Instructions</label>
          <textarea name="brief" value={formData.brief} onChange={handleChange} className="form-textarea" placeholder="Detail the requirements here..." />
        </div>
        
        <div className="form-group">
          <label>Assign To</label>
          <select name="assignee" value={formData.assignee} onChange={handleChange} className="form-select">
            <option value="Junior Lawyer 1">Junior Lawyer 1</option>
            <option value="Junior Lawyer 2">Junior Lawyer 2</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="form-input" />
        </div>
        
        <button type="submit" className="btn-submit">Assign Task</button>
      </form>
    </div>
  );
};

export default CaseCreationForm;