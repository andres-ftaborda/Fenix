
import React, { useState } from 'react';

// Removed unnecessary User and mockUsers imports as authentication logic is delegated to the parent via useAuth.login

interface LoginViewProps {
  onLogin: (email: string) => Promise<void>;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Use async/await to handle the login process from useAuth and capture potential errors
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Delegate authentication to the onLogin callback (which is useAuth.login in App.tsx)
      await onLogin(email);
      // Success is handled by App.tsx re-rendering when currentUser state changes
    } catch (err: any) {
      // Handle authentication errors (e.g., user not found) returned by authService via useAuth
      setError(err.message || 'Credenciales inválidas. Contacta al administrador.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-600 rounded-2xl mb-4 shadow-lg shadow-orange-900/20">
            <span className="text-4xl font-black italic text-white tracking-tighter">F</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">FÉNIX CRM</h1>
          <p className="text-slate-400 mt-2">Sistema de Gestión Comercial Interno</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Correo Corporativo</label>
              <input 
                type="email" 
                required
                placeholder="ejemplo@fenix.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="text-[10px] text-slate-400 mt-1">Usa admin@fenix.com o carlos@fenix.com para pruebas</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Contraseña</label>
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-medium rounded-lg">
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <span>Iniciar Sesión</span>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 text-xs mt-8">
          &copy; {new Date().getFullYear()} FÉNIX CRM • Acceso Restringido
        </p>
      </div>
    </div>
  );
};

export default LoginView;
