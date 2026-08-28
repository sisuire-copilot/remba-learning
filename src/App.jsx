import { useState, useEffect } from 'react';
import { getCoursesByStep } from './data/courses';
import { fetchCourseContent } from './services/contentParser';
import { useApp } from './context/AppContext';
import CourseCard from './components/CourseCard';
import ContentViewer from './components/ContentViewer';
import QuizMode from './components/QuizMode';
import FlashcardMode from './components/FlashcardMode';
import ProgressBar from './components/ProgressBar';
import Header from './components/Header';
import Celebration from './components/Celebration';
import './App.css';

function App() {
  const { state, actions } = useApp();
  const [view, setView] = useState('home');
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  
  useEffect(() => {
    if (state.currentCourse && view === 'course') {
      loadContent();
    }
  }, [state.currentCourse, view]);
  
  const loadContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCourseContent(state.currentCourse.txtUrl);
      setContent(data);
      actions.setCurrentSection(data.sections[0] || null);
    } catch {
      setError('コンテンツの読み込みに失敗しました。オフラインモードで表示します。');
      const mock = await fetchCourseContent(state.currentCourse.txtUrl);
      setContent(mock);
      actions.setCurrentSection(mock.sections[0] || null);
    } finally {
      setLoading(false);
    }
  };
  
  const handleStartCourse = (course) => {
    actions.setCurrentCourse(course);
    actions.setLearningMode('read');
    setView('course');
  };
  
  const handleCompleteCourse = () => {
    if (state.currentCourse) {
      actions.completeCourse(state.currentCourse.id);
      actions.addXP(100);
      setView('complete');
    }
  };
  
  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeView onStartCourse={handleStartCourse} user={state.user} />;
      case 'course':
        return (
          <CourseView
            course={state.currentCourse}
            content={content}
            loading={loading}
            error={error}
            currentSection={state.currentSection}
            learningMode={state.learningMode}
            onSectionChange={actions.setCurrentSection}
            onModeChange={actions.setLearningMode}
            onComplete={handleCompleteCourse}
            quizQuestions={quizQuestions}
            setQuizQuestions={setQuizQuestions}
            flashcards={flashcards}
            setFlashcards={setFlashcards}
            user={state.user}
          />
        );
      case 'complete':
        return <CompleteView course={state.currentCourse} onBack={() => setView('home')} />;
      default:
        return <HomeView onStartCourse={handleStartCourse} user={state.user} />;
    }
  };
  
  return (
    <div className="app">
      <Header user={state.user} onHomeClick={() => setView('home')} />
      <main className="main-content">{renderView()}</main>
      {state.showCelebration && <Celebration onClose={actions.hideCelebration} />}
    </div>
  );
}

function HomeView({ onStartCourse, user }) {
  const steps = [1, 2, 3];
  const stepTitles = { 1: 'STEP 1: 考える力', 2: 'STEP 2: 分析する力', 3: 'STEP 3: 実践する力' };
  
  return (
    <div className="home-view">
      <div className="hero">
        <h1>🏢 RE MBA Learning</h1>
        <p className="subtitle">ビジネス基礎知識を楽しく学ぼう</p>
        <div className="user-stats">
          <div className="stat">
            <span className="stat-value">Lv.{user.level}</span>
            <span className="stat-label">レベル</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.xp} XP</span>
            <span className="stat-label">経験値</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.streak}日</span>
            <span className="stat-label">継続</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.completedCourses.length}/11</span>
            <span className="stat-label">修了</span>
          </div>
        </div>
      </div>
      
      <div className="progress-overview">
        <ProgressBar current={user.completedCourses.length} total={11} />
      </div>
      
      {steps.map(step => (
        <section key={step} className="step-section">
          <h2 className="step-title">{stepTitles[step]}</h2>
          <div className="course-grid">
            {getCoursesByStep(step).map(course => (
              <CourseCard
                key={course.id}
                course={course}
                completed={user.completedCourses.includes(course.id)}
                quizScore={user.quizScores[course.id]}
                onClick={() => onStartCourse(course)}
              />
            ))}
          </div>
        </section>
      ))}
      
      <div className="achievements-preview">
        <h3>🏆 獲得バッジ</h3>
        <div className="badges">
          {[
            { id: 'first-course', label: '初めての修了', icon: '🌟' },
            { id: 'five-courses', label: '5科目制覇', icon: '🏅' },
            { id: 'all-courses', label: '全科目マスター', icon: '👑' },
            { id: 'streak-3', label: '3日連続', icon: '🔥' },
            { id: 'streak-7', label: '1週間継続', icon: '⚡' },
            { id: 'xp-500', label: '500XP到達', icon: '💎' }
          ].map(badge => (
            <div key={badge.id} className={`badge ${user.achievements.includes(badge.id) ? 'earned' : 'locked'}`}>
              <span className="badge-icon">{badge.icon}</span>
              <span className="badge-label">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CourseView({ 
  course, content, loading, error, currentSection, learningMode, 
  onSectionChange, onModeChange, onComplete, quizQuestions, setQuizQuestions,
  flashcards, setFlashcards, user
}) {
  if (!course) return <div>コースが選択されていません</div>;
  
  const modes = [
    { id: 'read', label: '📖 読む', desc: 'じっくり理解' },
    { id: 'quiz', label: '🧠 クイズ', desc: '理解度チェック' },
    { id: 'flashcard', label: '🎴 フラッシュカード', desc: '暗記・復習' }
  ];
  
  return (
    <div className="course-view">
      <div className="course-header">
        <button className="back-btn" onClick={() => window.history.back()}>← 戻る</button>
        <div className="course-info">
          <span className="course-icon" style={{ background: course.color }}>{course.icon}</span>
          <div>
            <h2>{course.title}</h2>
            <p className="course-meta">{course.estimatedTime} • {course.tags.join(' / ')}</p>
          </div>
        </div>
        <div className="course-xp">+{100} XP</div>
      </div>
      
      <div className="mode-tabs">
        {modes.map(mode => (
          <button
            key={mode.id}
            className={`mode-tab ${learningMode === mode.id ? 'active' : ''}`}
            onClick={() => onModeChange(mode.id)}
          >
            <span>{mode.label}</span>
            <small>{mode.desc}</small>
          </button>
        ))}
      </div>
      
      {loading && <div className="loading">コンテンツを読み込み中... 📚</div>}
      {error && <div className="error-message">{error}</div>}
      
      {content && !loading && (
        <>
          {learningMode === 'read' && (
            <ContentViewer
              content={content}
              currentSection={currentSection}
              onComplete={onComplete}
              completed={user.completedCourses.includes(course.id)}
            />
          )}
          {learningMode === 'quiz' && (
            <QuizMode
              content={content}
              questions={quizQuestions}
              setQuestions={setQuizQuestions}
              onComplete={onComplete}
            />
          )}
          {learningMode === 'flashcard' && (
            <FlashcardMode
              content={content}
              cards={flashcards}
              setCards={setFlashcards}
            />
          )}
        </>
      )}
    </div>
  );
}

function CompleteView({ course, onBack }) {
  return (
    <div className="complete-view">
      <div className="celebration-card">
        <div className="celebration-icon">🎉</div>
        <h2>おめでとうございます！</h2>
        <p className="course-name">{course?.title} を修了しました</p>
        <div className="rewards">
          <div className="reward">+100 XP</div>
          <div className="reward">継続日数 +1</div>
        </div>
        <button className="btn-primary" onClick={onBack}>ホームに戻る</button>
      </div>
    </div>
  );
}

export default App;