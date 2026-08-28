import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const initialState = {
  user: {
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    completedCourses: [],
    achievements: [],
    quizScores: {}
  },
  currentCourse: null,
  currentSection: null,
  learningMode: 'read',
  quizAnswers: {},
  showCelebration: false
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_COURSE':
      return { ...state, currentCourse: action.payload, currentSection: null };
    case 'SET_CURRENT_SECTION':
      return { ...state, currentSection: action.payload };
    case 'SET_LEARNING_MODE':
      return { ...state, learningMode: action.payload };
    case 'ADD_XP': {
      const newXp = state.user.xp + action.payload;
      const newLevel = Math.floor(newXp / 100) + 1;
      return {
        ...state,
        user: { ...state.user, xp: newXp, level: newLevel },
        showCelebration: true
      };
    }
    case 'COMPLETE_COURSE': {
      const completed = [...state.user.completedCourses, action.payload];
      const today = new Date().toISOString().split('T')[0];
      const lastDate = state.user.lastActiveDate;
      let streak = state.user.streak;
      
      if (lastDate) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        if (lastDate === yesterday) streak += 1;
        else if (lastDate !== today) streak = 1;
      } else {
        streak = 1;
      }
      
      const newAchievements = checkAchievements(completed, newXp, streak);
      
      return {
        ...state,
        user: {
          ...state.user,
          completedCourses: completed,
          lastActiveDate: today,
          streak,
          achievements: [...new Set([...state.user.achievements, ...newAchievements])]
        },
        showCelebration: true
      };
    }
    case 'SET_QUIZ_ANSWER':
      return {
        ...state,
        quizAnswers: { ...state.quizAnswers, [action.payload.questionId]: action.payload.answer }
      };
    case 'SUBMIT_QUIZ': {
      const { courseId, score } = action.payload;
      return {
        ...state,
        user: {
          ...state.user,
          quizScores: { ...state.user.quizScores, [courseId]: score }
        },
        quizAnswers: {}
      };
    }
    case 'HIDE_CELEBRATION':
      return { ...state, showCelebration: false };
    case 'LOAD_USER_DATA': {
      const saved = localStorage.getItem('remba-user');
      if (saved) {
        return { ...state, user: { ...state.user, ...JSON.parse(saved) } };
      }
      return state;
    }
    default:
      return state;
  }
}

function checkAchievements(completedCourses, xp, streak) {
  const achievements = [];
  if (completedCourses.length === 1) achievements.push('first-course');
  if (completedCourses.length === 5) achievements.push('five-courses');
  if (completedCourses.length === 11) achievements.push('all-courses');
  if (xp >= 500) achievements.push('xp-500');
  if (xp >= 1000) achievements.push('xp-1000');
  if (streak >= 3) achievements.push('streak-3');
  if (streak >= 7) achievements.push('streak-7');
  if (streak >= 30) achievements.push('streak-30');
  return achievements;
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  useEffect(() => {
    dispatch({ type: 'LOAD_USER_DATA' });
  }, []);
  
  useEffect(() => {
    localStorage.setItem('remba-user', JSON.stringify(state.user));
  }, [state.user]);
  
  const actions = {
    setCurrentCourse: (course) => dispatch({ type: 'SET_CURRENT_COURSE', payload: course }),
    setCurrentSection: (section) => dispatch({ type: 'SET_CURRENT_SECTION', payload: section }),
    setLearningMode: (mode) => dispatch({ type: 'SET_LEARNING_MODE', payload: mode }),
    addXP: (amount) => dispatch({ type: 'ADD_XP', payload: amount }),
    completeCourse: (courseId) => dispatch({ type: 'COMPLETE_COURSE', payload: courseId }),
    setQuizAnswer: (questionId, answer) => dispatch({ type: 'SET_QUIZ_ANSWER', payload: { questionId, answer } }),
    submitQuiz: (courseId, score) => dispatch({ type: 'SUBMIT_QUIZ', payload: { courseId, score } }),
    hideCelebration: () => dispatch({ type: 'HIDE_CELEBRATION' })
  };
  
  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}