import React, { useState } from 'react';
import { Target, ArrowRight } from 'lucide-react';

export default function DiagnosticTest() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);

  const questions = [
    { text: "What is the primary function of mitochondria in a cell?", options: ["Protein synthesis", "Energy production (ATP)", "Cell division", "Photosynthesis"] },
    { text: "Which mathematical concept is used to find the maximum or minimum of a function?", options: ["Algebra", "Geometry", "Calculus (Derivatives)", "Statistics"] },
    { text: "In programming, what is a closure?", options: ["A way to close a file", "A function bundled with its lexical scope", "A generic error handler", "A syntax for loops"] }
  ];

  const handleNext = () => {
    if (selected !== null && currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else if (currentQ === questions.length - 1) {
      alert("Test submitted successfully!");
    }
  };

  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Target size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>Diagnostic Knowledge Test</h1>
      </div>

      <div style={{ background: 'white', padding: '16px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-muted)' }}>
          <span>Question {currentQ + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
        <div className="progress-rail">
          <div className="progress-track" style={{ width: `${progress}%`, background: 'var(--success)' }}></div>
        </div>
      </div>

      <div className="card" style={{ padding: '40px 32px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '32px', color: 'var(--text-main)', lineHeight: '1.4' }}>
          {questions[currentQ].text}
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          {questions[currentQ].options.map((opt, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelected(idx)}
              style={{ padding: '16px 24px', border: `2px solid ${selected === idx ? 'var(--primary)' : '#e2e8f0'}`, borderRadius: '8px', cursor: 'pointer', background: selected === idx ? 'rgba(59, 130, 246, 0.05)' : 'white', transition: 'var(--transition)', fontWeight: selected === idx ? '600' : '400', display: 'flex', alignItems: 'center', gap: '16px' }}
            >
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${selected === idx ? 'var(--primary)' : '#cbd5e1'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {selected === idx && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>}
              </div>
              {opt}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button 
            onClick={handleNext} 
            disabled={selected === null}
            className="btn-primary" 
            style={{ opacity: selected === null ? 0.5 : 1, cursor: selected === null ? 'not-allowed' : 'pointer' }}
          >
            {currentQ === questions.length - 1 ? 'Submit Test' : 'Next Question'} <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
