import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

import './styles/global.css';

import Navbar from './components/common/Navbar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SeniorDashboard from './pages/SeniorDashboard';
import JuniorDashboard from './pages/JuniorDashboard';

import DraftWorkspace from './pages/DraftWorkspace'; 

function App() {
  const { userRole } = useContext(AuthContext);

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        
        <Routes>
       
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={
            userRole ? <Navigate to="/dashboard" /> : <Login />
          } />

          <Route path="/dashboard" element={
            userRole === 'senior' ? <SeniorDashboard /> : 
            userRole === 'junior' ? <JuniorDashboard /> : 
            <Navigate to="/login" />
          } />

          <Route path="/draft/:caseId" element={
            userRole ? <DraftWorkspace /> : <Navigate to="/login" />
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;