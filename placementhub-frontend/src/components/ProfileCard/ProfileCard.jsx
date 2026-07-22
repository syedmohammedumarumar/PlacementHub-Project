import React, { useContext } from 'react';
import { ProfileContext } from '../../context/ProfileContext';
import { Edit } from 'lucide-react';
import './ProfileCard.css';

const ProfileCard = ({ profile, onEdit }) => {
  const { name, email, avatar, github, linkedin, bio } = profile;

  return (
    <div className="profile-card glass">
      <div className="avatar-wrapper">
        <img src={avatar} alt={`${name}'s avatar`} className="avatar" />
      </div>
      <div className="info">
        <h2 className="name">{name}</h2>
        <p className="email">{email}</p>
        <p className="bio">{bio}</p>
        <div className="links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="icon-link">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="icon-link">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          )}
        </div>
      </div>
      <button className="edit-btn" onClick={onEdit} aria-label="Edit profile">
        <Edit size={18} />
      </button>
    </div>
  );
};

export default ProfileCard;
