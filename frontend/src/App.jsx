import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, LogIn, UserPlus, LayoutDashboard, BrainCog, Edit3, MessageSquare, Calendar, BarChart2, User } from 'lucide-react';

// Import Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import DiagnosticTest from './pages/DiagnosticTest';
import ConceptCoach from './pages/ConceptCoach';
import Feedback from './pages/Feedback';
import StudyPlanner from './pages/StudyPlanner';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';

const SidebarLayout = ({ children }) => {
  const location = useLocation();
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/diagnostic', label: 'Diagnostic Test', icon: <Edit3 size={20} /> },
    { path: '/coach', label: 'Concept Coach', icon: <BrainCog size={20} /> },
    { path: '/feedback', label: 'Feedback', icon: <MessageSquare size={20} /> },
    { path: '/planner', label: 'Study Planner', icon: <Calendar size={20} /> },
    { path: '/analytics', label: 'Analytics', icon: <BarChart2 size={20} /> },
    { path: '/profile', label: 'Profile', icon: <User size={20} /> },
  ];

  return (
    <div className="layout-dashboard">
      <div className="sidebar">
        <div className="sidebar-logo">
          <BrainCog className="text-primary" size={28} />
          EduNova AI
        </div>
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path} 
            className={`sidebar-item ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
        <div style={{marginTop: 'auto'}}>
          <Link to="/" className="sidebar-item" style={{color: 'var(--danger)'}}>
            <UserPlus size={20} />
            Logout
          </Link>
        </div>
      </div>
      <div className="main-content fade-in">
        {children}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        <Route path="/dashboard" element={<SidebarLayout><Dashboard /></SidebarLayout>} />
        <Route path="/diagnostic" element={<SidebarLayout><DiagnosticTest /></SidebarLayout>} />
        <Route path="/coach" element={<SidebarLayout><ConceptCoach /></SidebarLayout>} />
        <Route path="/feedback" element={<SidebarLayout><Feedback /></SidebarLayout>} />
        <Route path="/planner" element={<SidebarLayout><StudyPlanner /></SidebarLayout>} />
        <Route path="/analytics" element={<SidebarLayout><Analytics /></SidebarLayout>} />
        <Route path="/profile" element={<SidebarLayout><Profile /></SidebarLayout>} />
      </Routes>
    </Router>
  );
}
