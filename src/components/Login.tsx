import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, Database, BarChart3 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { theme } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular proceso de login (por ahora solo redirecciona)
    setTimeout(() => {
      setIsLoading(false);
      // Aquí irá la lógica de autenticación en el futuro
      window.location.href = '/';
    }, 1500);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-deepseek-dark to-deepseek-darker' 
        : 'bg-gradient-to-br from-blue-50 to-gray-100'
    }`}>  
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <div className={`p-3 rounded-2xl ${
              theme === 'dark' ? 'bg-deepseek-light' : 'bg-blue-100'
            }`}>
              <img 
                src="/images/BSI - LogoBW.png" 
                alt="DWInsight Logo"
                className="w-80 h-25 object-cover"
              />
              {/* <BarChart3 size={40} className={theme === 'dark' ? 'text-deepseek-text' : 'text-blue-600'} /> */}
            </div>
          </div>
          
          <h2 className={`text-3xl font-bold mb-2 ${
            theme === 'dark' ? 'text-deepseek-text' : 'text-gray-900'
          }`}>
            DWInsight
          </h2>
          <p className={`text-lg ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Analytics Platform
          </p>
          <p className={`mt-2 text-sm ${
            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
          }`}>
            Accede a tus dashboards y análisis de datos
          </p>
        </div>

        {/* Formulario */}
        <div className={`rounded-2xl shadow-xl p-8 transition-colors duration-300 ${
          theme === 'dark' ? 'bg-deepseek-light' : 'bg-white'
        }`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-deepseek-text' : 'text-gray-700'
              }`}>
                Correo electrónico
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors duration-300 ${
                    theme === 'dark' 
                      ? 'bg-deepseek-dark border-gray-600 text-deepseek-text placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
                  placeholder="usuario@empresa.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className={`block text-sm font-medium mb-2 ${
                theme === 'dark' ? 'text-deepseek-text' : 'text-gray-700'
              }`}>
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 pr-12 rounded-lg border transition-colors duration-300 ${
                    theme === 'dark' 
                      ? 'bg-deepseek-dark border-gray-600 text-deepseek-text placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded transition-colors duration-300 ${
                    theme === 'dark' 
                      ? 'text-gray-400 hover:text-deepseek-text' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className={`rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${
                    theme === 'dark' ? 'bg-deepseek-dark' : 'bg-white'
                  }`}
                />
                <span className={`ml-2 text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Recordar sesión
                </span>
              </label>

              <a
                href="#"
                className={`text-sm font-medium transition-colors duration-300 ${
                  theme === 'dark' 
                    ? 'text-blue-400 hover:text-blue-300' 
                    : 'text-blue-600 hover:text-blue-500'
                }`}
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : theme === 'dark'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Iniciar sesión
                </>
              )}
            </button>
          </form>

          {/* Footer del formulario */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                ¿No tienes una cuenta?{' '}
                <a
                  href="#"
                  className={`font-medium transition-colors duration-300 ${
                    theme === 'dark' 
                      ? 'text-blue-400 hover:text-blue-300' 
                      : 'text-blue-600 hover:text-blue-500'
                  }`}
                >
                  Solicitar acceso
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Información de la plataforma */}
        <div className={`text-center p-4 rounded-lg ${
          theme === 'dark' ? 'bg-deepseek-dark/50' : 'bg-blue-50'
        }`}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Database size={16} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />
            <span className={`text-sm font-medium ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              Plataforma de Analytics
            </span>
          </div>
          <p className={`text-xs ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Acceso seguro a dashboards de APV, Traspasos y métricas comerciales
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;