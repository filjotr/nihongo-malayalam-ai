import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import AITeacher from './components/AITeacher';
import Lessons from './components/Lessons';
import Vocabulary from './components/Vocabulary';
import WritingPractice from './components/WritingPractice';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
  };

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '22px' }}>🎌</span>
          <div>
            <div className="jp-text" style={{ fontSize: '13px', fontWeight: '700', lineHeight: 1 }}>日本語 Learn</div>
            <div style={{ fontSize: '11px', color: '#8E9CAF' }}>AI Japanese Assistant</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'rgba(243,156,18,0.15)', border: '1px solid rgba(243,156,18,0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', color: '#F39C12' }}>
            ⭐ 150 XP
          </div>
          <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1 }}>
        {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
        {activeTab === 'ai-teacher' && <AITeacher />}
        {activeTab === 'lessons' && <Lessons />}
        {activeTab === 'vocabulary' && <Vocabulary />}
        {activeTab === 'writing' && <WritingPractice />}
      </main>

      {/* Docked Mobile Bottom Nav */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
