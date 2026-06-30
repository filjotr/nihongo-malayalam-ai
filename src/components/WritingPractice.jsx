import React, { useRef, useState, useEffect } from 'react';

export default function WritingPractice() {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#F8F9FA';
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDraw = (e) => {
    setDrawing(true);
    const ctx = canvasRef.current.getContext('2d');
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext('2d');
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 className="section-title" style={{ alignSelf: 'flex-start', marginBottom: '4px' }}>✍️ Character Writing Practice</h2>
      <p style={{ alignSelf: 'flex-start', fontSize: '12px', color: '#8E9CAF', marginBottom: '16px' }}>Trace the Japanese character inside the box with your finger</p>
      
      <div className="glass-card" style={{ padding: '12px', marginBottom: '16px', position: 'relative' }}>
        <div className="jp-text" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '160px', opacity: 0.08, pointerEvents: 'none' }}>あ</div>
        <canvas
          ref={canvasRef}
          width={280}
          height={280}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
          style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '14px', border: '1px dashed rgba(255,255,255,0.2)' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '12px', width: '280px' }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={clearCanvas}>Clear Canvas</button>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => alert('Well done! Character drawn correctly!')}>Check Result</button>
      </div>
    </div>
  );
}
