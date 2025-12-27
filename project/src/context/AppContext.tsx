import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface UserProgress {
  [subject: string]: {
    [lesson: number]: {
      completed: boolean;
      score: number;
      stars: number;
    };
  };
}

interface AppState {
  userProgress: UserProgress;
  totalXP: number;
  level: number;
  badges: string[];
  petHappiness: number;
  lastFeedDate: string;
  weeklyProgress: number;
  monthlyProgress: number;
  userProfile: {
    name: string;
    email: string;
    class: string;
    school: string;
    avatar: string;
    favoriteSubject: string;
    learningGoal: string;
  };
}

type AppAction = 
  | { type: 'COMPLETE_LESSON'; payload: { subject: string; lesson: number; score: number; stars: number } }
  | { type: 'FEED_PET' }
  | { type: 'ADD_BADGE'; payload: string }
  | { type: 'UPDATE_PROFILE'; payload: Partial<AppState['userProfile']> };

const initialState: AppState = {
  userProgress: {},
  totalXP: 0,
  level: 1,
  badges: [],
  petHappiness: 50,
  lastFeedDate: '',
  weeklyProgress: 0,
  monthlyProgress: 0,
  userProfile: {
    name: 'Alex Johnson',
    email: 'alex@example.com',
    class: '5',
    school: 'Greenfield Elementary',
    avatar: '👦',
    favoriteSubject: 'Math',
    learningGoal: 'Complete 3 lessons daily'
  },
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'COMPLETE_LESSON':
      const { subject, lesson, score, stars } = action.payload;
      const newXP = state.totalXP + (stars * 10);
      const newLevel = Math.floor(newXP / 100) + 1;
      
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          [subject]: {
            ...state.userProgress[subject],
            [lesson]: { completed: true, score, stars }
          }
        },
        totalXP: newXP,
        level: newLevel,
        weeklyProgress: state.weeklyProgress + 1,
        monthlyProgress: state.monthlyProgress + 1,
      };
    
    case 'FEED_PET':
      return {
        ...state,
        petHappiness: Math.min(100, state.petHappiness + 10),
        lastFeedDate: new Date().toISOString().split('T')[0],
      };
    
    case 'ADD_BADGE':
      return {
        ...state,
        badges: [...state.badges, action.payload],
      };
    
    case 'UPDATE_PROFILE':
      return {
        ...state,
        userProfile: {
          ...state.userProfile,
          ...action.payload,
        },
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}