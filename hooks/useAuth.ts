
import { useState, useEffect } from 'react';
import { User } from '../types';
import { authService } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = authService.getSession();
    if (session) setUser(session);
    setLoading(false);
  }, []);

  const login = async (email: string) => {
    const user = await authService.login(email);
    setUser(user);
    authService.saveSession(user);
  };

  const logout = () => {
    setUser(null);
    authService.clearSession();
  };

  return { user, login, logout, loading };
};
