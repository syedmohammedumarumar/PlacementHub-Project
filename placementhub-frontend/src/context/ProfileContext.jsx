import React, { createContext, useState, useEffect } from 'react';

// Initial dummy profile data
  // Initial dummy profile data
const defaultProfile = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: '/assets/avatar-placeholder.png',
  github: 'https://github.com/johndoe',
  linkedin: 'https://linkedin.com/in/johndoe',
  bio: 'Passionate software engineer seeking opportunities.',
  skills: ['JavaScript', 'React', 'CSS'],
  resume: null
};

export const ProfileContext = createContext({
  profile: defaultProfile,
  updateProfile: () => {}
});

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const updateProfile = (updates) => {
    setProfile((prev) => {
      const merged = { ...prev, ...updates };
      localStorage.setItem('profile', JSON.stringify(merged));
      return merged;
    });
  };

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile));
  }, [profile]);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
