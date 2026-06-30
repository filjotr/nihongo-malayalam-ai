import React, { useState } from 'react';

export default function AITeacher() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ ജാപ്പനീസ് ടീച്ചർ ആണ്. ജാപ്പനീസ് ഭാഷയുമായി ബന്ധപ്പെട്ട ഏത് സംശയവും മലയാളത്തിൽ ചോദിക്കൂ!' }
  ]);
  const [input, setInput] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (apiKey) {
      setLoading(true);
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `You are a native Japanese teacher explaining to a Malayalam speaker. Explain everything in clear Malayalam. Question: ${currentInput}` }] }]
          })
        });
        const data = await res.json();
        const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "ക്ഷമിക്കണം, മറുപടി ലഭിച്ചില്ല.";
        setMessages(prev => [...prev, { role: 'ai', text: aiReply }]);
      } catch (err) {
        setMessages(prev => [...prev, { role: 'ai', text: "കണക്ഷൻ എറർ വന്നിരിക്കുന്നു." }]);
      } finally {
        setLoading(false);
      }
    } else {
      // Offline fallback explanation
      setMessages(prev => [...prev, { role: 'ai', text: 'വളരെ നല്ല ചോദ്യം! ജാപ്പനീസിൽ "നന്ദി" പറയാൻ "ありがとう (Arigatou — അരിഗാതൊ)" എന്നാണ് ഉപയോഗിക്കുന്നത്.' }]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)', padding: '16px' }}>
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700' }}>🤖 AI Japanese Sensei</h2>
        <p style={{ fontSize: '12px', color: '#8E9CAF' }}>Ask any Japanese doubts — AI explains in Malayalam!</p>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '12px' }}>
        {messages.map((m, i) => (
          <div
            key={i}
            className="glass-card ml-text"
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              background: m.role === 'user' ? '#C0392B' : 'rgba(26,26,38,0.8)',
              padding: '12px 16px',
              maxWidth: '85%'
            }}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          placeholder="Ask your doubt in Malayalam or English..."
          value={input}
          onChange={e => setInput(e.target.value)}
          style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: '#12121A', color: 'white', fontSize: '14px' }}
        />
        <button className="btn btn-primary" onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
