import React from 'react';
import { speakJapanese } from '../utils/speech';

export default function Dashboard({ setActiveTab }) {
  return (
    <div style={{ padding: '16px' }}>
      {/* AI Personal Assistant Greeting Box */}
      <div className="glass-card" style={{ marginBottom: '20px', background: 'linear-gradient(135deg, rgba(192,57,43,0.18), rgba(0,0,0,0.4))', borderColor: 'rgba(231,76,60,0.3)' }}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#C0392B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🎌</div>
          <div>
            <div style={{ fontSize: '12px', color: '#2ECC71', fontWeight: '600' }}>● AI Japanese Assistant</div>
            <div style={{ fontSize: '17px', fontWeight: '700' }}>Konnichiwa! Ready to study today?</div>
          </div>
        </div>
        <div className="ml-text" style={{ fontSize: '13px', color: '#CED4DA', lineHeight: '1.6', marginBottom: '16px' }}>
          മലയാളത്തിലൂടെ വളരെ എളുപ്പത്തിൽ ജാപ്പനീസ് പഠിക്കാൻ ഞാൻ എപ്പോഴും ഒപ്പമുണ്ട്. സംശയങ്ങൾ ചോദിക്കാൻ താഴെ ക്ലിക്ക് ചെയ്യൂ!
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setActiveTab('ai-teacher')}>
            💬 Ask AI Sensei
          </button>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setActiveTab('lessons')}>
            ▶ View Roadmap
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        <div className="glass-card" style={{ padding: '14px', borderLeft: '4px solid #F1C40F' }}>
          <div style={{ fontSize: '20px' }}>🔥 3</div>
          <div style={{ fontSize: '12px', color: '#8E9CAF' }}>Day Streak</div>
        </div>
        <div className="glass-card" style={{ padding: '14px', borderLeft: '4px solid #F39C12' }}>
          <div style={{ fontSize: '20px' }}>⭐ 150</div>
          <div style={{ fontSize: '12px', color: '#8E9CAF' }}>Total XP Points</div>
        </div>
      </div>

      {/* Word of the Day */}
      <div className="glass-card" style={{ padding: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: '700', color: '#E74C3C' }}>✨ Word of the Day</span>
          <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => speakJapanese('こんにちは')}>🔊 Listen</button>
        </div>
        <div className="jp-text" style={{ fontSize: '36px', fontWeight: '700', marginBottom: '4px' }}>こんにちは</div>
        <div style={{ display: 'flex', gap: '16px', fontSize: '13px', marginBottom: '8px' }}>
          <div><span style={{ color: '#8E9CAF' }}>Romaji:</span> <b>Konnichiwa</b></div>
          <div className="ml-text"><span style={{ color: '#8E9CAF' }}>ഉച്ചാരണം:</span> <b style={{ color: '#F39C12' }}>കൊന്നിച്ചിവ</b></div>
        </div>
        <div className="ml-text" style={{ fontSize: '16px', fontWeight: '600' }}>അർത്ഥം: നമസ്കാരം (Hello)</div>
      </div>
    </div>
  );
}
