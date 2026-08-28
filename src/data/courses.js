export const courses = [
  {
    id: 'critical-thinking',
    title: 'クリティカルシンキング',
    step: 1,
    icon: '🧠',
    color: '#6366f1',
    txtUrl: 'https://remba.top/webcontents/クリティカルシンキング/クリティカルシンキング_ナレッジ.html',
    description: '論理的思考の基礎と実践的なフレームワークを学ぶ',
    tags: ['思考法', '問題解決', '意思決定'],
    estimatedTime: '45分'
  },
  {
    id: 'accounting',
    title: 'アカウンティング',
    step: 1,
    icon: '📊',
    color: '#10b981',
    txtUrl: 'https://remba.top/webcontents/アカウンティング/アカウンティング_ナレッジ.html',
    description: '財務諸表の読み方と経営数値の活用法',
    tags: ['財務', '数値分析', '経営判断'],
    estimatedTime: '40分'
  },
  {
    id: 'strategy',
    title: '経営戦略',
    step: 2,
    icon: '📈',
    color: '#f59e0b',
    txtUrl: 'https://remba.top/webcontents/経営戦略/経営戦略_ナレッジ.html',
    description: '事業の方向性を決める戦略的思考フレームワーク',
    tags: ['戦略', '競合分析', 'ポジショニング'],
    estimatedTime: '50分'
  },
  {
    id: 'marketing',
    title: 'マーケティング',
    step: 2,
    icon: '🎯',
    color: '#ef4444',
    txtUrl: 'https://remba.top/webcontents/マーケティング/マーケティング_ナレッジ.html',
    description: '顧客価値を創造し届けるマーケティングの全体像',
    tags: ['顧客理解', '価値創造', 'ブランド'],
    estimatedTime: '45分'
  },
  {
    id: 'scm',
    title: 'SCM基礎・戦略',
    step: 2,
    icon: '🔗',
    color: '#8b5cf6',
    txtUrl: 'https://remba.top/webcontents/scm/scm基礎編_ナレッジ.html',
    description: 'サプライチェーンマネジメントの基礎から戦略まで',
    tags: ['サプライチェーン', '物流', '在庫管理'],
    estimatedTime: '40分'
  },
  {
    id: 'leadership',
    title: 'リーダーシップ',
    step: 3,
    icon: '👑',
    color: '#ec4899',
    txtUrl: 'https://remba.top/webcontents/リーダーシップ/リーダーシップ_ナレッジ.html',
    description: '人を動かし組織を導くリーダーシップの技術',
    tags: ['人材育成', 'チームビルディング', '影響力'],
    estimatedTime: '35分'
  },
  {
    id: 'org-management',
    title: '組織管理',
    step: 3,
    icon: '🏢',
    color: '#14b8a6',
    txtUrl: 'https://remba.top/webcontents/組織管理/組織管理_ナレッジ.html',
    description: '組織を効果的に運営するマネジメント手法',
    tags: ['組織設計', '評価制度', '文化醸成'],
    estimatedTime: '35分'
  },
  {
    id: 'facilitation',
    title: 'ファシリテーション',
    step: 3,
    icon: '🤝',
    color: '#06b6d4',
    txtUrl: 'https://remba.top/webcontents/ファシリテーション/ファシリテーション_ナレッジ.html',
    description: '会議やワークショップを成功に導くファシリテーション技術',
    tags: ['会議運営', '合意形成', 'ワークショップ'],
    estimatedTime: '30分'
  },
  {
    id: 'finance',
    title: 'ファイナンス',
    step: 3,
    icon: '💰',
    color: '#84cc16',
    txtUrl: 'https://remba.top/webcontents/ファイナンス/ファイナンス_ナレッジ.html',
    description: '経営判断に活かすファイナンス理論と実践',
    tags: ['投資判断', '資本政策', 'バリュエーション'],
    estimatedTime: '40分'
  },
  {
    id: 'operations',
    title: 'オペレーションマネジメント',
    step: 3,
    icon: '⚙️',
    color: '#f97316',
    txtUrl: 'https://remba.top/webcontents/scm/オペレーションマネジメント_ナレッジ.html',
    description: '現場の仕組みを最適化するオペレーション管理',
    tags: ['プロセス改善', '品質管理', '現場力'],
    estimatedTime: '35分'
  },
  {
    id: 'mis',
    title: '経営情報システム',
    step: 3,
    icon: '💻',
    color: '#64748b',
    txtUrl: 'https://remba.top/webcontents/経営情報システム/経営情報システム_ナレッジ.html',
    description: 'ITを活用した経営課題解決とDX推進',
    tags: ['DX', 'システム企画', 'データ活用'],
    estimatedTime: '35分'
  }
];

export const getCourseById = (id) => courses.find(c => c.id === id);

export const getCoursesByStep = (step) => courses.filter(c => c.step === step);