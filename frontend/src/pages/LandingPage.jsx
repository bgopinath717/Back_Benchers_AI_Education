import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCog, CheckSquare, Calendar, BarChart2, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const features = [
    { title: 'AI Concept Coach', desc: 'Interactive conversational AI to break down complex topics.', icon: <BrainCog size={32} color="var(--primary-light)" /> },
    { title: 'Rubric-based Feedback', desc: 'Detailed, structured feedback tailored to scoring rubrics.', icon: <CheckSquare size={32} color="var(--success)" /> },
    { title: 'Study Planner', desc: 'Smart organization to manage tasks and upcoming exams.', icon: <Calendar size={32} color="var(--accent)" /> },
    { title: 'Progress Analytics', desc: 'Visualize mastery and uncover your weak areas over time.', icon: <BarChart2 size={32} color="var(--warning)" /> }
  ];

  return (
    <div className="fade-in">
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 48px', alignItems: 'center', background: 'white', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
          <BrainCog />
          EduNova AI
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/login" className="btn-outline">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '24px', background: 'linear-gradient(to right, var(--primary), #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Personalized AI Learning Companion
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 40px' }}>
          Adaptive learning with multilingual support. Master complex concepts faster with highly personalized guidance and automated analytics.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <Link to="/register" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Get Started <ArrowRight size={20} />
          </Link>
          <Link to="/dashboard" className="btn-outline" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Try Demo
          </Link>
        </div>
      </main>

      {/* Features Grid */}
      <section className="container" style={{ padding: '40px 20px 100px' }}>
        <div className="grid-4">
          {features.map((feature, idx) => (
            <div key={idx} className="card" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div style={{ background: '#f8fafc', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--text-main)' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
