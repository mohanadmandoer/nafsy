import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { checkIsAllowed, getAllowedUsers } from '../lib/auth';
import { SUPER_ADMIN_EMAIL } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (email: string) => Promise<boolean>;
  logout: () => void;
  allowedUsers: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (checkIsAllowed(email)) {
      setUser({
        email,
        isAdmin: true,
        isSuperAdmin: email === SUPER_ADMIN_EMAIL
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const allowedUsers = getAllowedUsers();

  return (
    <AuthContext.Provider value={{ user, login, logout, allowedUsers }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
