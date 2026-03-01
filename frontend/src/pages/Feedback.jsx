import React, { useEffect, useState } from 'react';
import { MessageSquare, ThumbsUp, Lightbulb, AlertCircle } from 'lucide-react';
import axios from 'axios';

export default function Feedback() {
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    // Connect to FastAPI to get feedback data
    axios.post('http://127.0.0.1:8000/api/feedback', {})
      .then(res => setFeedback(res.data))
      .catch(err => {
        setFeedback({
          scores: { clarity: 85, structure: 70, logic: 90, evidence: 80 },
          suggestions: [
            "Consider adding stronger topic sentences.",
            "Use more precise vocabulary in the intro.",
            "Better transition between paragraph 2 and 3."
          ]
        });
      });
  }, []);

  if (!feedback) return <div style={{ padding: '40px' }}>Loading feedback...</div>;

  const scoreData = [
    { label: 'Clarity', score: feedback.scores.clarity, color: 'var(--primary)' },
    { label: 'Structure', score: feedback.scores.structure, color: 'var(--warning)' },
    { label: 'Logic', score: feedback.scores.logic, color: 'var(--success)' },
    { label: 'Evidence', score: feedback.scores.evidence, color: 'var(--accent)' }
  ];

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <MessageSquare size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>Rubric Feedback</h1>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThumbsUp size={24} color="var(--primary)" /> Category Scores
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {scoreData.map((item, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontWeight: '500' }}>
                  <span>{item.label}</span>
                  <span>{item.score}%</span>
                </div>
                <div className="progress-rail">
                  <div className="progress-track" style={{ width: `${item.score}%`, background: item.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lightbulb size={24} color="var(--warning)" /> Constructive Suggestions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {feedback.suggestions.map((sug, idx) => (
              <div key={idx} style={{ 
                background: '#f8fafc', 
                padding: '16px 20px', 
                borderRadius: '8px', 
                borderLeft: '4px solid var(--warning)',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start'
              }}>
                <AlertCircle size={20} color="var(--warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ margin: 0, lineHeight: '1.5', color: 'var(--text-main)' }}>{sug}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
