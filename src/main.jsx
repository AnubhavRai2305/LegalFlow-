import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CaseProvider } from './context/CaseContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CaseProvider>
        <App />
      </CaseProvider>
    </AuthProvider>
  </React.StrictMode>
);