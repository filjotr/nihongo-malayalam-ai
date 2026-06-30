import React, { useState } from 'react';
import { speakJapanese } from '../utils/speech';

const words = [
  { jp: 'いぬ', romaji: 'Inu', ml: 'ഇനു', meaning: 'നായ (Dog)', kanji: '犬' },
  { jp: 'ねこ', romaji: 'Neko', ml: 'നെകൊ', meaning: 'പൂച്ച (Cat)', kanji: '猫' },
  { jp: 'みず', romaji: 'Mizu', ml: 'മിസു', meaning: 'വെള്ളം (Water)', kanji: '水' },
  { jp: 'ほん', romaji: 'Hon', ml: 'ഹോൻ', meaning: 'പുസ്തകം (Book)', kanji: '本' }
];

export default function Vocabulary() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const word = words[index];

  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', marginBottom: '16px' }}>
        <h2 className="section-title">🃏 Vocabulary Flashcards</h2>
        <p style={{ fontSize: '12px', color: '#8E9CAF' }}>Click on any card to flip and view Malayalam meaning</p>
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="glass-card"
        style={{
          width: '100%',
          height: '240px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          background: flipped ? 'linear-gradient(135deg, rgba(192,57,43,0.25), rgba(0,0,0,0.5))' : 'var(--glass-bg)',
          transition: 'all 0.3s ease',
          marginBottom: '20px'
        }}
      >
        {!flipped ? (
          <>
            <div className="jp-text" style={{ fontSize: '56px', fontWeight: '700', marginBottom: '8px' }}>{word.kanji}</div>
            <div className="jp-text" style={{ fontSize: '22px', color: '#E74C3C' }}>{word.jp}</div>
            <div style={{ fontSize: '12px', color: '#8E9CAF', marginTop: '16px' }}>👆 Click to flip card</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '14px', color: '#8E9CAF', marginBottom: '4px' }}>Romaji: <b>{word.romaji}</b></div>
            <div className="ml-text" style={{ fontSize: '18px', color: '#F39C12', marginBottom: '8px' }}>ഉച്ചാരണം: <b>{word.ml}</b></div>
            <div className="ml-text" style={{ fontSize: '24px', fontWeight: '700' }}>{word.meaning}</div>
            <button
              className="btn btn-secondary"
              style={{ marginTop: '16px', padding: '6px 14px' }}
              onClick={(e) => { e.stopPropagation(); speakJapanese(word.jp); }}
            >
              🔊 Listen Audio
            </button>
          </>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
        <button
          className="btn btn-secondary"
          style={{ flex: 1 }}
          disabled={index === 0}
          onClick={() => { setIndex(i => Math.max(0, i - 1)); setFlipped(false); }}
        >
          ← Previous
        </button>
        <button
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={index === words.length - 1}
          onClick={() => { setIndex(i => Math.min(words.length - 1, i + 1)); setFlipped(false); }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
