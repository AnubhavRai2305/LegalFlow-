import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck, BrainCircuit, ArrowRight } from 'lucide-react';
import '../styles/LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="badge">AI-Powered Legal Workflows</div>
          <h1 className="hero-title">
            Elevate Your Firm's <br />
            <span className="text-gradient">Case Management</span>
          </h1>
          <p className="hero-subtitle">
            Stop wasting billable hours reviewing early-stage drafts with glaring errors. 
            Automate quality control with intelligent case file heuristics.
          </p>
          
          <div className="hero-cta">
            <Link to="/login" className="btn-primary btn-large">
              Platform Login
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="features-section">
        <div className="section-header">
          <h2>Streamlined Process</h2>
          <p>Everything you need to review and approve drafts faster.</p>
        </div>
        
        <div className="bento-grid">
          <div className="bento-card card-tall">
            <div className="card-icon">
              <FileCheck size={32} color="var(--color-accent)" />
            </div>
            <h3>1. Assign Tasks</h3>
            <p>Seniors create cases, attach briefs, and set strict deadlines for Junior Lawyers with crystal clear objectives.</p>
          </div>
          
          <div className="bento-card">
            <div className="card-icon">
              <BrainCircuit size={32} color="var(--color-accent)" />
            </div>
            <h3>2. AI Analysis</h3>
            <p>Juniors draft documents that are gated by our AI engine to ensure minimum legal heuristics are met before submission.</p>
          </div>
          
          <div className="bento-card">
            <div className="card-icon">
              <ShieldCheck size={32} color="var(--color-accent)" />
            </div>
            <h3>3. Final Review</h3>
            <p>Seniors receive a clean queue of pre-screened drafts, ready for quick approval or targeted feedback.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;