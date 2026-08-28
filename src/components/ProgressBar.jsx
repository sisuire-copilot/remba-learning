function ProgressBar({ current, total }) {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  
  return (
    <div className="progress-overview-bar">
      <div className="progress-info">
        <span>全体進捗</span>
        <span>{current} / {total} 科目修了</span>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
      <div className="progress-steps">
        {Array.from({ length: total }, (_, i) => (
          <div key={i} className={`step-dot ${i < current ? 'completed' : ''}`}></div>
        ))}
      </div>
    </div>
  );
}

export default ProgressBar;