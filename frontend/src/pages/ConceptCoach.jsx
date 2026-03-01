import React, { useState } from 'react';
import { BrainCog, Send, Sparkles, Navigation, Info } from 'lucide-react';
import axios from 'axios';

export default function ConceptCoach() {
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "Hello! I'm your AI Concept Coach. What concept would you like me to explain today?" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!inputVal.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: inputVal }];
    setMessages(newMsgs);
    setInputVal('');
    setLoading(true);

    try {
      // Connect to FastAPI Backend
      const res = await axios.post('http://127.0.0.1:8000/api/concept-coach', { message: inputVal });
      setMessages([...newMsgs, { sender: 'ai', text: res.data.response }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMsgs, { sender: 'ai', text: "I'm sorry, I couldn't reach the backend. Are you sure the FastAPI server is running on port 8000?" }]);
    } finally {
      setLoading(false);
    }
  };

  const insertAction = (action) => {
    setInputVal(action);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <BrainCog size={32} color="var(--primary)" />
        <h1 style={{ fontSize: '2rem', margin: 0, color: 'var(--text-main)' }}>AI Concept Coach</h1>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button className="btn-outline" onClick={() => insertAction("Give me Hint 1 for defining Recursion")} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.9rem' }}>
          <Sparkles size={16} /> Hint 1
        </button>
        <button className="btn-outline" onClick={() => insertAction("Give me an advanced Hint (Hint 2)")} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.9rem' }}>
          <Navigation size={16} /> Hint 2
        </button>
        <button className="btn-primary" onClick={() => insertAction("Please explain the entire concept clearly")} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.9rem' }}>
          <Info size={16} /> Explain Concept
        </button>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              background: msg.sender === 'user' ? 'var(--primary)' : '#f8fafc',
              color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
              padding: '16px 24px',
              borderRadius: '16px',
              borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
              borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '16px',
              maxWidth: '80%',
              lineHeight: '1.6',
              boxShadow: 'var(--shadow-sm)'
            }}>
              {msg.text}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', background: '#f8fafc', padding: '16px 24px', borderRadius: '16px', borderBottomLeftRadius: '4px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--primary-light)', borderRadius: '50%', animation: 'fadeIn 1s infinite alternate' }}></div>
                <div style={{ width: '8px', height: '8px', background: 'var(--primary-light)', borderRadius: '50%', animation: 'fadeIn 1s 0.2s infinite alternate' }}></div>
                <div style={{ width: '8px', height: '8px', background: 'var(--primary-light)', borderRadius: '50%', animation: 'fadeIn 1s 0.4s infinite alternate' }}></div>
              </div>
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Type your question or answer here..." 
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            style={{ paddingRight: '60px', borderRadius: '32px', background: '#f1f5f9' }}
          />
          <button 
            onClick={handleSend}
            style={{ position: 'absolute', right: '10px', top: '10px', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'var(--transition)' }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
