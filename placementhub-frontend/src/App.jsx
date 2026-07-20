import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import { NotificationProvider } from './context/NotificationContext';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <UserProvider>
            <NotificationProvider>
              <div className="app-container">
                <AppRoutes />
              </div>
            </NotificationProvider>
          </UserProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
