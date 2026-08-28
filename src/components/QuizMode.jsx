import { useState, useEffect } from 'react';
import { generateQuizQuestions } from '../services/contentParser';

function QuizMode({ content, questions, setQuestions, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [generated, setGenerated] = useState(false);
  
  useEffect(() => {
    if (!generated && content && questions.length === 0) {
      generateQuizQuestions(content).then(qs => {
        setQuestions(qs);
        setGenerated(true);
      });
    }
  }, [content, questions.length, generated]);
  
  if (!content || questions.length === 0) {
    return <div className="quiz-loading">クイズを生成中... 🧠</div>;
  }
  
  const question = questions[currentQuestion];
  const isLast = currentQuestion === questions.length - 1;
  const selectedAnswer = answers[question.id];
  const isCorrect = selectedAnswer === question.correctAnswer;
  
  const handleAnswer = (answer) => {
    setAnswers(prev => ({ ...prev, [question.id]: answer }));
  };
  
  const handleNext = () => {
    if (isLast) {
      const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length;
      const finalScore = Math.round((correctCount / questions.length) * 100);
      setScore(finalScore);
      setShowResult(true);
    } else {
      setCurrentQuestion(prev => prev + 1);
    }
  };
  
  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setScore(0);
    setGenerated(false);
    setQuestions([]);
  };
  
  if (showResult) {
    return (
      <div className="quiz-result">
        <div className="result-card">
          <h2>クイズ完了！</h2>
          <div className="score-circle">
            <span className="score-value">{score}%</span>
          </div>
          <p className="score-message">
            {score >= 80 ? '素晴らしい！完璧に理解しています 🎉' :
             score >= 60 ? 'よくできました！復習でさらに定着 💪' :
             'もう一度チャレンジしてみよう 🔥'}
          </p>
          <div className="result-actions">
            <button className="btn-secondary" onClick={handleRestart}>もう一度挑戦</button>
            <button className="btn-primary" onClick={() => onComplete()}>コースを修了</button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="quiz-mode">
      <div className="quiz-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
        </div>
        <span>第 {currentQuestion + 1} 問 / 全 {questions.length} 問</span>
      </div>
      
      <div className="question-card">
        <p className="question-text">{question.question}</p>
        <div className="options">
          {question.options.map((option, i) => (
            <button
              key={i}
              className={`option ${selectedAnswer === option ? 'selected' : ''} ${selectedAnswer && option === question.correctAnswer ? 'correct' : ''} ${selectedAnswer && option === selectedAnswer && option !== question.correctAnswer ? 'incorrect' : ''}`}
              onClick={() => !selectedAnswer && handleAnswer(option)}
              disabled={!!selectedAnswer}
            >
              {option}
            </button>
          ))}
        </div>
        
        {selectedAnswer && (
          <div className="explanation">
            <span className={isCorrect ? 'correct-icon' : 'incorrect-icon'}>
              {isCorrect ? '✅' : '❌'}
            </span>
            <p>{question.explanation}</p>
          </div>
        )}
      </div>
      
      <button 
        className={`btn-next ${selectedAnswer ? '' : 'disabled'}`}
        onClick={handleNext}
        disabled={!selectedAnswer}
      >
        {isLast ? '結果を見る' : '次の問題へ'}
      </button>
    </div>
  );
}

export default QuizMode;