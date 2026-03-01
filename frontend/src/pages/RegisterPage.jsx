import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCog } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }} className="fade-in">
      <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <BrainCog size={48} color="var(--primary)" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.8rem', margin: '0 0 8px 0', color: 'var(--text-main)' }}>Create Account</h2>
          <p style={{ color: 'var(--text-muted)' }}>Join EduNova AI today</p>
        </div>
        <form onSubmit={(e) => { 
          e.preventDefault(); 
          const name = e.target.elements[0].value;
          localStorage.setItem('edunovaUser', JSON.stringify({ name }));
          navigate('/dashboard'); 
        }}>
          <div className="grid-2" style={{ gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" required className="input-field" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" required className="input-field" placeholder="john@example.com" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" required className="input-field" placeholder="Secure password" />
          </div>
          <div className="grid-2" style={{ gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Preferred Language</label>
              <select className="input-field" defaultValue="English" required>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
                <option value="Mandarin">Mandarin</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Grade</label>
              <select className="input-field" defaultValue="High School" required>
                <option value="Middle School">Middle School</option>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Professional">Professional</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px', padding: '14px' }}>
            Register Now
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
