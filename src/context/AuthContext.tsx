import React, { createContext, useContext, useState, useEffect } from 'react';

interface GameRecord {
  score: number;
  date: string;
}

interface User {
  username: string;
  loginTime: string;
  history: GameRecord[];
  highScore: number;
}

interface AuthContextType {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
  saveGame: (score: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('snake_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (username: string) => {
    const now = new Date().toLocaleString();
    const existingData = localStorage.getItem(`snake_data_${username}`);
    let userData: User;

    if (existingData) {
      const parsed = JSON.parse(existingData);
      userData = { ...parsed, loginTime: now };
    } else {
      userData = {
        username,
        loginTime: now,
        history: [],
        highScore: 0,
      };
    }

    setUser(userData);
    localStorage.setItem('snake_user', JSON.stringify(userData));
    localStorage.setItem(`snake_data_${username}`, JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('snake_user');
  };

  const saveGame = (score: number) => {
    if (!user) return;

    const newRecord: GameRecord = {
      score,
      date: new Date().toLocaleString(),
    };

    const updatedHistory = [newRecord, ...user.history].slice(0, 10); // 只保留最近 10 筆
    const newHighScore = Math.max(user.highScore, score);

    const updatedUser = {
      ...user,
      history: updatedHistory,
      highScore: newHighScore,
    };

    setUser(updatedUser);
    localStorage.setItem('snake_user', JSON.stringify(updatedUser));
    localStorage.setItem(`snake_data_${user.username}`, JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, saveGame }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
