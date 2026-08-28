import { useState } from 'react';

function CourseCard({ course, completed, quizScore, onClick }) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <article 
      className={`course-card ${completed ? 'completed' : ''}`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--course-color': course.color }}
    >
      <div className="card-top">
        <span className="course-icon-large">{course.icon}</span>
        {completed && <span className="completion-badge">✅ 修了済み</span>}
      </div>
      <h3 className="course-title">{course.title}</h3>
      <p className="course-desc">{course.description}</p>
      <div className="course-tags">
        {course.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <div className="card-bottom">
        <span className="estimated-time">⏱ {course.estimatedTime}</span>
        {quizScore !== undefined && (
          <span className="quiz-score">🎯 {quizScore}%</span>
        )}
      </div>
      {hovered && !completed && (
        <div className="card-overlay">
          <span>クリックして開始 →</span>
        </div>
      )}
    </article>
  );
}

export default CourseCard;