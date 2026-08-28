function Header({ user, onHomeClick }) {
  return (
    <header className="app-header">
      <button className="logo-btn" onClick={onHomeClick}>
        <span className="logo-icon">🏢</span>
        <span className="logo-text">RE MBA Learning</span>
      </button>
      <div className="header-stats">
        <div className="stat-item">
          <span className="stat-icon">⚡</span>
          <span className="stat-value">{user.xp} XP</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <span className="stat-value">{user.streak}日</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🏆</span>
          <span className="stat-value">Lv.{user.level}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;