import React from 'react';

const RichTextEditor = ({ value, onChange, readOnly }) => {
  return (
    <div className="editor-section">
      <textarea 
        className="simple-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        placeholder={readOnly ? "Waiting for draft..." : "Start typing your legal draft here..."}
      />
    </div>
  );
};

export default RichTextEditor;