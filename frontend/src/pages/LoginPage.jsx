import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCog } from 'lucide-react';

export default function LoginPage() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }} className="fade-in">
      <div className="card" style={{ maxWidth: '400px', width: '100%', padding: '40px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <BrainCog size={48} color="var(--primary)" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.8rem', margin: '0 0 8px 0', color: 'var(--text-main)' }}>Welcome back</h2>
          <p style={{ color: 'var(--text-muted)' }}>Login to your EduNova AI account</p>
        </div>
        <form onSubmit={(e) => { 
          e.preventDefault(); 
          // Extract email before @ for a mock name if logging in
          const email = e.target.elements[0].value;
          const mockName = email.split('@')[0];
          localStorage.setItem('edunovaUser', JSON.stringify({ name: mockName.charAt(0).toUpperCase() + mockName.slice(1) }));
          window.location.href = '/dashboard'; 
        }}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" required className="input-field" placeholder="Enter your email" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" required className="input-field" placeholder="Enter your password" />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px', padding: '14px' }}>
            Login to Dashboard
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary-light)', fontWeight: '600' }}>Register</Link>
        </p>
      </div>
    </div>
  );
}
