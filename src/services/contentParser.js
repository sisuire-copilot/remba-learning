const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

export async function fetchCourseContent(txtUrl) {
  try {
    const response = await fetch(`${CORS_PROXY}${encodeURIComponent(txtUrl)}`);
    if (!response.ok) throw new Error('Failed to fetch');
    const html = await response.text();
    return parseKnowledgeHtml(html);
  } catch (error) {
    console.error('Fetch error:', error);
    return getMockContent(txtUrl);
  }
}

function parseKnowledgeHtml(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  
  const sections = [];
  let currentSection = null;
  let currentSubsection = null;
  
  const content = doc.querySelector('body') || doc;
  
  const headings = content.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, li, blockquote, pre, table');
  
  headings.forEach(el => {
    const tag = el.tagName.toLowerCase();
    const text = el.textContent?.trim() || '';
    
    if (!text) return;
    
    if (tag.match(/^h[1-3]$/)) {
      if (currentSubsection) {
        currentSection.subsections.push(currentSubsection);
      }
      if (currentSection) {
        sections.push(currentSection);
      }
      currentSection = {
        id: generateId(text),
        title: text,
        level: parseInt(tag[1]),
        content: [],
        subsections: []
      };
      currentSubsection = null;
    } else if (tag === 'h4' || tag === 'h5' || tag === 'h6') {
      if (currentSubsection) {
        currentSection.subsections.push(currentSubsection);
      }
      currentSubsection = {
        id: generateId(text),
        title: text,
        level: parseInt(tag[1]),
        content: []
      };
    } else if (tag === 'p') {
      const item = { type: 'paragraph', text };
      if (currentSubsection) {
        currentSubsection.content.push(item);
      } else if (currentSection) {
        currentSection.content.push(item);
      } else {
        sections.push({ type: 'paragraph', text });
      }
    } else if (tag === 'ul' || tag === 'ol') {
      const items = Array.from(el.querySelectorAll('li')).map(li => li.textContent?.trim()).filter(Boolean);
      const item = { type: 'list', ordered: tag === 'ol', items };
      if (currentSubsection) {
        currentSubsection.content.push(item);
      } else if (currentSection) {
        currentSection.content.push(item);
      }
    } else if (tag === 'blockquote') {
      const item = { type: 'quote', text };
      if (currentSubsection) {
        currentSubsection.content.push(item);
      } else if (currentSection) {
        currentSection.content.push(item);
      }
    } else if (tag === 'pre' || tag === 'code') {
      const item = { type: 'code', text };
      if (currentSubsection) {
        currentSubsection.content.push(item);
      } else if (currentSection) {
        currentSection.content.push(item);
      }
    } else if (tag === 'table') {
      const rows = Array.from(el.querySelectorAll('tr')).map(row => 
        Array.from(row.querySelectorAll('th, td')).map(cell => cell.textContent?.trim() || '')
      );
      const item = { type: 'table', rows };
      if (currentSubsection) {
        currentSubsection.content.push(item);
      } else if (currentSection) {
        currentSection.content.push(item);
      }
    }
  });
  
  if (currentSubsection) currentSection.subsections.push(currentSubsection);
  if (currentSection) sections.push(currentSection);
  
  return {
    title: doc.querySelector('h1')?.textContent?.trim() || '知識コンテンツ',
    sections: sections.length > 0 ? sections : [{ type: 'paragraph', text: 'コンテンツを読み込めませんでした。' }]
  };
}

function generateId(text) {
  return text.toLowerCase().replace(/[^a-z0-9あ-んア-ン一-龯]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

function getMockContent(txtUrl) {
  const courseId = txtUrl.split('/').slice(-2, -1)[0];
  return {
    title: courseId,
    sections: [
      {
        id: 'intro',
        title: '概要',
        level: 2,
        content: [
          { type: 'paragraph', text: 'このコンテンツは現在読み込み中です。実際のデータはremba.topから取得されます。' },
          { type: 'paragraph', text: 'オフラインモードではサンプルコンテンツを表示します。' }
        ],
        subsections: []
      }
    ]
  };
}

export async function generateQuizQuestions(content, count = 5) {
  const questions = [];
  const paragraphs = extractParagraphs(content);
  
  for (let i = 0; i < Math.min(count, paragraphs.length); i++) {
    const text = paragraphs[i];
    const question = createQuestionFromText(text, i);
    if (question) questions.push(question);
  }
  
  return questions.length > 0 ? questions : getDefaultQuestions();
}

function extractParagraphs(content) {
  const paragraphs = [];
  
  function traverse(sections) {
    sections.forEach(section => {
      if (section.content) {
        section.content.forEach(item => {
          if (item.type === 'paragraph' && item.text.length > 50) {
            paragraphs.push(item.text);
          }
        });
      }
      if (section.subsections) {
        traverse(section.subsections);
      }
    });
  }
  
  traverse(content.sections || []);
  return paragraphs;
}

function createQuestionFromText(text, index) {
  const sentences = text.split(/[。．.]/).filter(s => s.trim().length > 20);
  if (sentences.length < 2) return null;
  
  const correctSentence = sentences[Math.floor(Math.random() * sentences.length)];
  const keywords = extractKeywords(correctSentence);
  
  if (keywords.length === 0) return null;
  
  const keyword = keywords[Math.floor(Math.random() * keywords.length)];
  const questionText = correctSentence.replace(keyword, '_____');
  
  const options = [keyword];
  const otherKeywords = extractKeywords(text).filter(k => k !== keyword);
  
  while (options.length < 4 && otherKeywords.length > 0) {
    const rand = otherKeywords.splice(Math.floor(Math.random() * otherKeywords.length), 1)[0];
    if (!options.includes(rand)) options.push(rand);
  }
  
  while (options.length < 4) {
    options.push(`選択肢${options.length + 1}`);
  }
  
  return {
    id: `q${index}`,
    question: questionText,
    options: shuffleArray(options),
    correctAnswer: keyword,
    explanation: `正解: ${keyword}。${correctSentence}`
  };
}

function extractKeywords(text) {
  const stopWords = ['こと', 'もの', 'ため', 'よう', 'これ', 'それ', 'あれ', 'この', 'その', 'あの', 'という', 'という', 'そして', 'しかし', 'ただし', 'また', 'さらに', 'つまり', 'すなわち', '具体的', '実践', '理論', '克服', '壁', '上の'];
  const words = text.match(/[一-龯ひらがなカタカナa-zA-Z0-9]{2,}/g) || [];
  return words.filter(w => w.length >= 2 && !stopWords.includes(w)).slice(0, 10);
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], [arr[j]]] = [arr[j], arr[i]];
  }
  return arr;
}

function getDefaultQuestions() {
  return [
    {
      id: 'q1',
      question: 'クリティカルシンキングの4つの基本姿勢に含まれないものはどれ？',
      options: ['仮説を持つ', '前向きに疑う', '要を押さえる', '完璧を目指す'],
      correctAnswer: '完璧を目指す',
      explanation: '4つの基本姿勢は「仮説を持つ」「前向きに疑う」「要を押さえる」「具体的な言葉を使う」です。'
    }
  ];
}