import React, { useState } from 'react';
import { User, LogOut, Settings, Camera } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    language: 'English',
    grade: 'High School'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <User size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>Your Profile</h1>
      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-light), var(--primary))', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2.5rem', fontWeight: 'bold' }}>
            A
            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'white', padding: '6px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', display: 'flex' }}>
              <Camera size={16} color="var(--text-muted)" />
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', margin: '0 0 8px 0', color: 'var(--text-main)' }}>{profile.name}</h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {profile.email} • {profile.grade}
            </p>
          </div>
        </div>

        <form onSubmit={handleUpdate}>
          <h3 style={{ margin: '0 0 24px 0', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={20} /> Account Settings
          </h3>
          <div className="grid-2" style={{ gap: '24px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="input-field" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="input-field" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Language</label>
              <select className="input-field" value={profile.language} onChange={e => setProfile({ ...profile, language: e.target.value })}>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Grade</label>
              <select className="input-field" value={profile.grade} onChange={e => setProfile({ ...profile, grade: e.target.value })}>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px' }}>
            <button 
              type="button"
              className="btn-outline" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)', borderColor: 'var(--danger)' }}
              onClick={() => navigate('/')}
            >
              <LogOut size={16} /> Logout out of EduNova
            </button>
            <button type="submit" className="btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
