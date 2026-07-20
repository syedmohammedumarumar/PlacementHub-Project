import React from 'react';
import './EmptyState.css';

const EmptyState = ({
  title = 'No Data Found',
  description = 'There is nothing to display here matching your criteria.',
  icon,
  action,
}) => {
  return (
    <div className="empty-state-card animate-fade-in">
      <div className="empty-state-content">
        {icon && <span className="empty-state-icon">{icon}</span>}
        <h3 className="empty-state-title">{title}</h3>
        <p className="empty-state-desc">{description}</p>
        {action && <div className="empty-state-action">{action}</div>}
      </div>
    </div>
  );
};

export default EmptyState;
