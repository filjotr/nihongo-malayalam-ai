import React from 'react';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: '🏠' },
    { id: 'ai-teacher', label: 'AI Sensei', icon: '🤖' },
    { id: 'lessons', label: 'Lessons', icon: '📚' },
    { id: 'vocabulary', label: 'Vocabulary', icon: '🃏' },
    { id: 'writing', label: 'Writing', icon: '✍️' }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <span style={{ fontSize: '20px' }}>{tab.icon}</span>
          <span style={{ fontSize: '11px', fontWeight: activeTab === tab.id ? '700' : '500' }}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
