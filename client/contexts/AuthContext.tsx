import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  joinDate: Date;
  totalScore: number;
  completedExercises: number;
  certificates: number;
  streak: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, name?: string) => Promise<boolean>;
  logout: () => void;
  updateUserProgress: (score: number, exerciseCount: number) => void;
  addCertificate: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Check for stored user session on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('emobot_user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        // Convert joinDate string back to Date object
        if (userData.joinDate) {
          try {
            userData.joinDate = new Date(userData.joinDate);
            // Validate that the Date object is valid
            if (isNaN(userData.joinDate.getTime())) {
              userData.joinDate = new Date();
            }
          } catch (dateError) {
            userData.joinDate = new Date();
          }
        } else {
          userData.joinDate = new Date();
        }
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('emobot_user');
      }
    }
  }, []);

  const login = async (email: string, password: string, name?: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // For demo purposes, accept any email/password
    // In real app, this would validate against a backend
    const userData: User = {
      id: Date.now().toString(),
      name: name || email.split('@')[0],
      email,
      joinDate: new Date(),
      totalScore: 0,
      completedExercises: 0,
      certificates: 0,
      streak: 0
    };

    setUser(userData);
    setIsAuthenticated(true);
    
    // Store user session
    localStorage.setItem('emobot_user', JSON.stringify(userData));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('emobot_user');
  };

  const updateUserProgress = (score: number, exerciseCount: number) => {
    if (user) {
      const updatedUser = {
        ...user,
        totalScore: user.totalScore + score,
        completedExercises: user.completedExercises + exerciseCount,
        streak: score === exerciseCount ? user.streak + 1 : 0
      };
      
      setUser(updatedUser);
      localStorage.setItem('emobot_user', JSON.stringify(updatedUser));
    }
  };

  const addCertificate = () => {
    if (user) {
      const updatedUser = {
        ...user,
        certificates: user.certificates + 1
      };
      
      setUser(updatedUser);
      localStorage.setItem('emobot_user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    login,
    logout,
    updateUserProgress,
    addCertificate
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
