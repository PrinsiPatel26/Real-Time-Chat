import React, { useEffect, useState, createContext, useContext } from 'react';
import { User } from '../types';
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: {children: ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem('chat_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);
  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    const newUser: User = {
      id: 'me',
      username: email.split('@')[0] || 'User',
      email,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      online: true
    };
    setUser(newUser);
    localStorage.setItem('chat_user', JSON.stringify(newUser));
  };
  const signup = async (username: string, email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    const newUser: User = {
      id: 'me',
      username,
      email,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      online: true
    };
    setUser(newUser);
    localStorage.setItem('chat_user', JSON.stringify(newUser));
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('chat_user');
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}