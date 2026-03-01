import React from 'react';
import { Link } from 'react-router-dom';
import { Target, TrendingUp, AlertCircle, ArrowRight, PlayCircle, FileText, CheckSquare, Calendar, BarChart } from 'lucide-react';

export default function Dashboard() {
  const weakAreas = ['Calculus (Integrals)', 'World History', 'Organic Chemistry'];
  
  // Retrieve user info from local storage, fallback to default
  const user = JSON.parse(localStorage.getItem('edunovaUser')) || { name: 'Alex' };


  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', margin: '0 0 8px 0', color: 'var(--text-main)' }}>Welcome back, {user.name}! 👋</h1>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Let's continue your learning journey today.</p>
        </div>
        <Link to="/diagnostic" className="btn-primary">
          <Target size={18} /> Take Diagnostic Test
        </Link>
      </div>

      <div className="grid-3" style={{ marginBottom: '32px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <TrendingUp color="var(--primary)" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-muted)' }}>Mastery Level</h3>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-main)' }}>72%</div>
          <div className="progress-rail">
            <div className="progress-track" style={{ width: '72%' }}></div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Target color="var(--success)" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-muted)' }}>Exam Readiness</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'conic-gradient(var(--success) 85%, #e2e8f0 0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                85%
              </div>
            </div>
            <div style={{ color: 'var(--success)', fontWeight: '500' }}>You are on track!</div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <AlertCircle color="var(--danger)" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-muted)' }}>Weak Areas Focus</h3>
          </div>
          <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
            {weakAreas.map((area, idx) => (
              <li key={idx} style={{ padding: '8px 0', borderBottom: idx !== weakAreas.length - 1 ? '1px solid #e2e8f0' : 'none', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--danger)' }}></div>
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', color: 'var(--text-main)' }}>Quick Actions</h2>
      <div className="grid-4">
        <Link to="/coach" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', textDecoration: 'none' }}>
          <div style={{ background: '#eff6ff', padding: '16px', borderRadius: '50%' }}><PlayCircle size={32} color="var(--primary)" /></div>
          <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Continue Learning</h4>
        </Link>
        <Link to="/feedback" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', textDecoration: 'none' }}>
          <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '50%' }}><CheckSquare size={32} color="var(--success)" /></div>
          <h4 style={{ margin: 0, color: 'var(--text-main)' }}>View Feedback</h4>
        </Link>
        <Link to="/planner" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', textDecoration: 'none' }}>
          <div style={{ background: '#fffbeb', padding: '16px', borderRadius: '50%' }}><Calendar size={32} color="var(--warning)" /></div>
          <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Study Planner</h4>
        </Link>
        <Link to="/analytics" className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', textDecoration: 'none' }}>
          <div style={{ background: '#f5f3ff', padding: '16px', borderRadius: '50%' }}><BarChart size={32} color="#8b5cf6" /></div>
          <h4 style={{ margin: 0, color: 'var(--text-main)' }}>Analytics</h4>
        </Link>
      </div>
    </div>
  );
}
