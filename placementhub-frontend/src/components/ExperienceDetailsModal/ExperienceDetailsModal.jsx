import React, { useState } from 'react';
import { X, HelpCircle, Code, HelpCircle as HrIcon, Lightbulb, CheckCircle2, AlertTriangle } from 'lucide-react';
import './ExperienceDetailsModal.css';

const ExperienceDetailsModal = ({ experience, onClose }) => {
  const [activeTab, setActiveTab] = useState('rounds');
  if (!experience) return null;

  const {
    studentName,
    avatar,
    companyName,
    role,
    verdict,
    difficulty,
    date,
    cgpa,
    experience: experienceText,
    rounds = [],
    technicalQuestions = [],
    hrQuestions = [],
    codingQuestions = [],
    studentTips = []
  } = experience;

  return (
    <div className="modal-overlay">
      <div className="experience-details-modal glass fade-in">
        <div className="modal-header">
          <div className="company-title-info">
            <span className="details-company-badge">{companyName}</span>
            <h2>{role}</h2>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <X size={22} />
          </button>
        </div>

        <div className="details-meta-summary">
          <div className="meta-item">
            <span className="meta-label">Candidate</span>
            <span className="meta-val">{avatar} {studentName}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">CGPA</span>
            <span className="meta-val">{cgpa}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Verdict</span>
            <span className={`meta-val verdict-text ${verdict.toLowerCase()}`}>
              {verdict}
            </span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Difficulty</span>
            <span className={`meta-val diff-text ${difficulty.toLowerCase()}`}>
              {difficulty}
            </span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Date</span>
            <span className="meta-val">{date}</span>
          </div>
        </div>

        <div className="modal-tabs">
          <button
            className={`tab-btn ${activeTab === 'rounds' ? 'active' : ''}`}
            onClick={() => setActiveTab('rounds')}
          >
            Overview & Rounds
          </button>
          <button
            className={`tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
            onClick={() => setActiveTab('technical')}
          >
            Technical & Coding
          </button>
          <button
            className={`tab-btn ${activeTab === 'hr-tips' ? 'active' : ''}`}
            onClick={() => setActiveTab('hr-tips')}
          >
            HR & Tips
          </button>
        </div>

        <div className="modal-body-content">
          {activeTab === 'rounds' && (
            <div className="tab-pane">
              <div className="details-section">
                <h3>Overall Experience</h3>
                <p className="full-experience-desc">{experienceText}</p>
              </div>
              
              {rounds.length > 0 && (
                <div className="details-section">
                  <h3>Rounds Detailed Timeline</h3>
                  <div className="details-rounds-list">
                    {rounds.map((round, index) => (
                      <div key={index} className="details-round-card">
                        <div className="round-header-info">
                          <span className="details-round-number">Round {index + 1}: {round.name}</span>
                          <span className={`round-status-badge ${round.result.toLowerCase()}`}>
                            {round.result === 'Cleared' ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                            {round.result}
                          </span>
                        </div>
                        <p className="details-round-description">{round.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'technical' && (
            <div className="tab-pane">
              <div className="details-section">
                <h3><Code size={18} /> Coding Challenges Asked</h3>
                {codingQuestions.length > 0 ? (
                  <div className="coding-questions-list">
                    {codingQuestions.map((q, index) => (
                      <div key={index} className="coding-question-card">
                        <div className="coding-q-meta">
                          <span className="coding-q-title">{q.title}</span>
                          <div className="coding-q-badges">
                            <span className="q-badge topic-badge">{q.topic}</span>
                            <span className={`q-badge diff-badge ${q.difficulty.toLowerCase()}`}>
                              {q.difficulty}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-questions-msg">No coding questions recorded.</p>
                )}
              </div>

              <div className="details-section">
                <h3><HelpCircle size={18} /> Technical & Conceptual Questions</h3>
                {technicalQuestions.length > 0 ? (
                  <ul className="questions-bullet-list">
                    {technicalQuestions.map((q, index) => (
                      <li key={index}>{q}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-questions-msg">No conceptual questions recorded.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'hr-tips' && (
            <div className="tab-pane">
              <div className="details-section">
                <h3><HrIcon size={18} /> HR & Behavioral Questions</h3>
                {hrQuestions.length > 0 ? (
                  <ul className="questions-bullet-list">
                    {hrQuestions.map((q, index) => (
                      <li key={index}>{q}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-questions-msg">No behavioral questions recorded.</p>
                )}
              </div>

              <div className="details-section">
                <h3><Lightbulb size={18} /> Student Tips & Strategy</h3>
                {studentTips.length > 0 ? (
                  <div className="details-tips-container">
                    {studentTips.map((tip, index) => (
                      <div key={index} className="details-tip-item">
                        <span className="tip-num">💡</span>
                        <p>{tip}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-questions-msg">No prep tips recorded.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceDetailsModal;
