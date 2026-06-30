import React from 'react';
import { lessonsData } from '../data/lessonsData';
import { speakJapanese } from '../utils/speech';

export default function Lessons() {
  return (
    <div style={{ padding: '16px' }}>
      <h2 className="section-title" style={{ marginBottom: '4px' }}>📚 Japanese Lessons Roadmap</h2>
      <p style={{ fontSize: '12px', color: '#8E9CAF', marginBottom: '16px' }}>JLPT N5 to N1 curriculum explained in Malayalam</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {lessonsData.map(lesson => (
          <div key={lesson.id} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ background: '#C0392B', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '700' }}>Day {lesson.id} • {lesson.level}</span>
              <span className="jp-text" style={{ fontSize: '13px', color: '#8E9CAF' }}>{lesson.titleJp}</span>
            </div>
            <h3 className="ml-text" style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{lesson.title}</h3>
            <p className="ml-text" style={{ fontSize: '12px', color: '#8E9CAF', marginBottom: '12px' }}>{lesson.desc}</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {lesson.words.map((w, idx) => (
                <div key={idx} style={{ background: 'rgba(0,0,0,0.25)', padding: '10px', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div className="jp-text" style={{ fontSize: '18px', fontWeight: '700' }}>{w.jp} <span style={{ fontSize: '12px', color: '#8E9CAF', fontWeight: '400' }}>({w.romaji})</span></div>
                    <div className="ml-text" style={{ fontSize: '13px', color: '#F39C12' }}>ഉച്ചാരണം: {w.ml}</div>
                    <div className="ml-text" style={{ fontSize: '12px', color: '#CED4DA' }}>അർത്ഥം: {w.meaning}</div>
                  </div>
                  <button className="btn btn-secondary" style={{ padding: '6px 10px' }} onClick={() => speakJapanese(w.jp)}>🔊 Listen</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
