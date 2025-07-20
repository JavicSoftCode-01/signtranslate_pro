import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLoginButtons from './components/SocialLoginButtons';
import LanguageSelector from './components/LanguageSelector';

const UserRegistrationLogin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/real-time-translation-interface');
    }
  }, [navigate]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock authentication - check for demo credentials
      const validCredentials = [
        { email: 'demo@signtranslate.com', password: 'Demo123!' },
        { email: 'usuario@ejemplo.com', password: 'Usuario123!' },
        { email: 'test@test.com', password: 'Test123!' }
      ];

      const isValidUser = validCredentials.some(
        cred => cred.email === formData.email && cred.password === formData.password
      );

      if (!isValidUser) {
        throw new Error('Credenciales inválidas. Usa: demo@signtranslate.com / Demo123!');
      }
      
      // Store authentication state
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('rememberMe', formData.rememberMe.toString());
      
      showNotification('¡Inicio de sesión exitoso! Redirigiendo...', 'success');
      
      setTimeout(() => {
        navigate('/real-time-translation-interface');
      }, 1500);
      
    } catch (error) {
      showNotification(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Store user data and authentication state
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userName', formData.name);
      localStorage.setItem('accessibilityPreferences', JSON.stringify({
        visualAssistance: formData.visualAssistance,
        audioAssistance: formData.audioAssistance
      }));
      
      showNotification('¡Cuenta creada exitosamente! Redirigiendo...', 'success');
      
      setTimeout(() => {
        navigate('/real-time-translation-interface');
      }, 1500);
      
    } catch (error) {
      showNotification('Error al crear la cuenta. Inténtalo de nuevo.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (providerId) => {
    setIsLoading(true);
    
    try {
      // Simulate social login
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', `usuario@${providerId}.com`);
      localStorage.setItem('loginProvider', providerId);
      
      showNotification(`¡Inicio de sesión con ${providerId} exitoso!`, 'success');
      
      setTimeout(() => {
        navigate('/real-time-translation-interface');
      }, 1500);
      
    } catch (error) {
      showNotification(`Error al iniciar sesión con ${providerId}`, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    showNotification('Se ha enviado un enlace de recuperación a tu correo electrónico', 'info');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setNotification(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-50">
      {/* Language Selector */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSelector />
      </div>

      {/* Notification */}
      {notification && (
        <div className={`
          fixed top-4 left-1/2 transform -translate-x-1/2 z-50
          px-6 py-3 rounded-lg shadow-soft-lg border
          ${notification.type === 'success' ? 'bg-success/10 border-success/20 text-success' : ''}
          ${notification.type === 'error' ? 'bg-error/10 border-error/20 text-error' : ''}
          ${notification.type === 'info' ? 'bg-primary/10 border-primary/20 text-primary' : ''}
        `}>
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <AuthHeader />

          {/* Auth Card */}
          <div className="bg-surface rounded-2xl shadow-soft-xl border border-border p-6 sm:p-8">
            {/* Tabs */}
            <AuthTabs 
              activeTab={activeTab}
              onTabChange={handleTabChange}
              isLoading={isLoading}
            />

            {/* Forms */}
            <div className="space-y-6">
              {activeTab === 'login' ? (
                <div
                  role="tabpanel"
                  id="login-panel"
                  aria-labelledby="login-tab"
                >
                  <LoginForm
                    onSubmit={handleLogin}
                    isLoading={isLoading}
                    onForgotPassword={handleForgotPassword}
                  />
                </div>
              ) : (
                <div
                  role="tabpanel"
                  id="register-panel"
                  aria-labelledby="register-tab"
                >
                  <RegisterForm
                    onSubmit={handleRegister}
                    isLoading={isLoading}
                  />
                </div>
              )}

              {/* Social Login */}
              <SocialLoginButtons
                onSocialLogin={handleSocialLogin}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-8 text-center space-y-4">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <button
                onClick={() => window.open('/privacy', '_blank')}
                className="hover:text-foreground transition-colors duration-200 focus-visible-ring rounded"
              >
                Política de Privacidad
              </button>
              <span>•</span>
              <button
                onClick={() => window.open('/terms', '_blank')}
                className="hover:text-foreground transition-colors duration-200 focus-visible-ring rounded"
              >
                Términos de Servicio
              </button>
              <span>•</span>
              <button
                onClick={() => window.open('/support', '_blank')}
                className="hover:text-foreground transition-colors duration-200 focus-visible-ring rounded"
              >
                Soporte
              </button>
            </div>
            
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} SignTranslate Pro. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="bg-surface rounded-lg p-6 shadow-soft-xl">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-foreground font-medium">
                {activeTab === 'login' ? 'Iniciando sesión...' : 'Creando cuenta...'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRegistrationLogin;