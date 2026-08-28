import { useEffect } from 'react';

function Celebration({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  
  return (
    <div className="celebration-overlay">
      <div className="celebration-modal">
        <div className="celebration-particles">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="particle" style={{ 
              '--i': i,
              '--angle': `${i * 30}deg`,
              '--color': ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'][i % 6]
            }}></span>
          ))}
        </div>
        <div className="celebration-content">
          <h2>🎉 素晴らしい！</h2>
          <p>経験値を獲得しました</p>
          <div className="xp-gained">+100 XP</div>
        </div>
      </div>
    </div>
  );
}

export default Celebration;