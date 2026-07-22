import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './AuthLayout.css';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <div className="auth-panel-left">
        <div className="auth-panel-content">
          <div className="auth-brand">
            <span className="auth-brand-icon">🎓</span>
            <span className="auth-brand-text">PlacementHub</span>
          </div>
          <h2 className="auth-panel-headline">
            Your Placement Journey<br />
            <span className="auth-panel-highlight">Starts Here.</span>
          </h2>
          <p className="auth-panel-subtext">
            Prepare smarter. Track companies. Ace your interviews. All in one platform.
          </p>
          <div className="auth-panel-features">
            {['📋 Company Explorer', '🗺 Learning Roadmaps', '💬 Interview Experiences', '📅 Placement Calendar'].map((f) => (
              <div key={f} className="auth-feature-tag">{f}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-panel-right">
        <div className="auth-form-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
