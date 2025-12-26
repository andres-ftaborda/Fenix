
import { User, UserRole } from '../types';
import { mockUsers } from '../mockData';

export const authService = {
  login: async (email: string): Promise<User> => {
    // Simulación de llamada a API (Next.js API route)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (user) resolve(user);
        else reject(new Error('Credenciales inválidas'));
      }, 500);
    });
  },
  
  saveSession: (user: User) => {
    localStorage.setItem('fenix_session', JSON.stringify(user));
  },
  
  getSession: (): User | null => {
    const data = localStorage.getItem('fenix_session');
    return data ? JSON.parse(data) : null;
  },
  
  clearSession: () => {
    localStorage.removeItem('fenix_session');
  }
};
