import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Activity, CircleDashed } from 'lucide-react';

const trendData = [
  { name: 'Week 1', score: 65 },
  { name: 'Week 2', score: 68 },
  { name: 'Week 3', score: 75 },
  { name: 'Week 4', score: 82 },
  { name: 'Week 5', score: 85 }
];

const subjectData = [
  { subject: 'Math', mastery: 85 },
  { subject: 'Physics', mastery: 78 },
  { subject: 'Chemistry', mastery: 65 },
  { subject: 'Biology', mastery: 92 },
  { subject: 'History', mastery: 70 }
];

export default function Analytics() {
  return (
    <div style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <Activity size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>Your Analytics</h1>
      </div>

      <div className="grid-3" style={{ marginBottom: '32px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 16px 0', color: 'var(--text-muted)' }}>Overall Confidence</h3>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CircleDashed size={120} color="var(--primary-light)" />
            <span style={{ position: 'absolute', fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>88%</span>
          </div>
          <p style={{ marginTop: '16px', color: 'var(--success)', fontWeight: '500' }}>+4% from last week</p>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ margin: '0 0 24px 0', color: 'var(--text-main)' }}>Performance Trend</h3>
          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                />
                <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 24px 0', color: 'var(--text-main)' }}>Subject Mastery</h3>
        <div style={{ width: '100%', height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="subject" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                cursor={{ fill: 'var(--bg-color)' }}
              />
              <Bar dataKey="mastery" fill="var(--primary-light)" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
