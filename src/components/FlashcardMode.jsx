import { useState, useEffect } from 'react';

function FlashcardMode({ content, cards, setCards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [generated, setGenerated] = useState(false);
  
  useEffect(() => {
    if (!generated && content && cards.length === 0) {
      const newCards = generateFlashcards(content);
      setCards(newCards);
      setGenerated(true);
    }
  }, [content, cards.length, generated]);
  
  if (!content || cards.length === 0) {
    return <div className="flashcard-loading">フラッシュカードを生成中... 🎴</div>;
  }
  
  const card = cards[currentIndex];
  const isLast = currentIndex === cards.length - 1;
  
  const handleFlip = () => setFlipped(!flipped);
  const handleNext = () => {
    if (isLast) setCurrentIndex(0);
    else setCurrentIndex(prev => prev + 1);
    setFlipped(false);
  };
  const handlePrev = () => {
    if (currentIndex === 0) setCurrentIndex(cards.length - 1);
    else setCurrentIndex(prev => prev - 1);
    setFlipped(false);
  };
  const handleShuffle = () => {
    setCards(prev => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setFlipped(false);
  };
  
  return (
    <div className="flashcard-mode">
      <div className="flashcard-controls">
        <span>{currentIndex + 1} / {cards.length}</span>
        <button className="btn-icon" onClick={handleShuffle} title="シャッフル">🔀</button>
      </div>
      
      <div className="flashcard-container" onClick={handleFlip}>
        <div className={`flashcard ${flipped ? 'flipped' : ''}`}>
          <div className="flashcard-front">
            <h3>Q.</h3>
            <p>{card.question}</p>
            <span className="flip-hint">クリックで裏返す 👆</span>
          </div>
          <div className="flashcard-back">
            <h3>A.</h3>
            <p>{card.answer}</p>
            {card.hint && <p className="flashcard-hint">💡 {card.hint}</p>}
          </div>
        </div>
      </div>
      
      <div className="flashcard-nav">
        <button className="btn-secondary" onClick={handlePrev} disabled={cards.length === 1}>← 前へ</button>
        <button className="btn-secondary" onClick={handleNext} disabled={cards.length === 1}>次へ →</button>
      </div>
      
      <div className="flashcard-progress">
        {cards.map((_, i) => (
          <div 
            key={i} 
            className={`progress-dot ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'done' : ''}`}
          ></div>
        ))}
      </div>
    </div>
  );
}

function generateFlashcards(content) {
  const cards = [];
  
  function extractCards(sections) {
    sections.forEach(section => {
      if (section.content) {
        section.content.forEach(item => {
          if (item.type === 'paragraph' && item.text.length > 30) {
            const sentences = item.text.split(/[。．.]/).filter(s => s.trim().length > 10);
            if (sentences.length >= 2) {
              const question = sentences[0] + '？';
              const answer = sentences.slice(1).join('。');
              cards.push({
                question: question.slice(0, 100),
                answer: answer.slice(0, 200),
                hint: section.title
              });
            }
          }
        });
      }
      if (section.subsections) {
        extractCards(section.subsections);
      }
    });
  }
  
  extractCards(content.sections || []);
  
  if (cards.length === 0) {
    cards.push(
      { question: 'クリティカルシンキングの4つの基本姿勢は？', answer: '1. 仮説を持つ 2. 前向きに疑う 3. 要を押さえる 4. 具体的な言葉を使う', hint: '1-2 CT実践の4つの基本姿勢' },
      { question: 'MECEとは？', answer: 'Mutually Exclusive, Collectively Exhaustive（モレなくダブりなく）', hint: '3-0 分解技術' },
      { question: '課題解決5ステップの第1ステップは？', answer: 'イシューの特定：「今、この場で必ず答えなければならない問いは何か？」', hint: '2-0 5ステップ全体像' }
    );
  }
  
  return cards.slice(0, 20);
}

export default FlashcardMode;