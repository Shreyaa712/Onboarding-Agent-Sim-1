import React, { createContext, useContext, useState, ReactNode } from 'react';

type OnboardingStage = 
  | 'welcome' 
  | 'personal-info' 
  | 'academic-history' 
  | 'document-upload' 
  | 'program-selection' 
  | 'tuition-payment' 
  | 'id-card' 
  | 'complete';

export const STAGES: OnboardingStage[] = [
  'welcome',
  'personal-info',
  'academic-history',
  'document-upload',
  'program-selection',
  'tuition-payment',
  'id-card',
  'complete'
];

interface User {
  email: string;
  name: string;
  role: 'student' | 'admin';
}

interface OnboardingData {
  firstName: string;
  lastName: string;
  documentsVerified: boolean;
  paymentStatus: 'pending' | 'completed';
  selectedProgram: string | null;
}

interface OnboardingContextType {
  user: User | null;
  login: (email: string, role: 'student' | 'admin') => void;
  logout: () => void;
  currentStage: OnboardingStage;
  setStage: (stage: OnboardingStage) => void;
  nextStage: () => void;
  prevStage: () => void;
  data: OnboardingData;
  updateData: (data: Partial<OnboardingData>) => void;
  progress: number;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [currentStage, setCurrentStage] = useState<OnboardingStage>('welcome');
  const [data, setData] = useState<OnboardingData>({
    firstName: '',
    lastName: '',
    documentsVerified: false,
    paymentStatus: 'pending',
    selectedProgram: null,
  });

  const login = (email: string, role: 'student' | 'admin') => {
    setUser({ email, name: email.split('@')[0], role });
    // Simulate session persistence
    localStorage.setItem('user_session', JSON.stringify({ email, role }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user_session');
    setCurrentStage('welcome');
  };

  const setStage = (stage: OnboardingStage) => setCurrentStage(stage);

  const nextStage = () => {
    const currentIndex = STAGES.indexOf(currentStage);
    if (currentIndex < STAGES.length - 1) {
      setCurrentStage(STAGES[currentIndex + 1]);
    }
  };

  const prevStage = () => {
    const currentIndex = STAGES.indexOf(currentStage);
    if (currentIndex > 0) {
      setCurrentStage(STAGES[currentIndex - 1]);
    }
  };

  const updateData = (newData: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const progress = Math.round(((STAGES.indexOf(currentStage)) / (STAGES.length - 1)) * 100);

  return (
    <OnboardingContext.Provider value={{ 
      user, login, logout, 
      currentStage, setStage, nextStage, prevStage, 
      data, updateData, progress 
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
