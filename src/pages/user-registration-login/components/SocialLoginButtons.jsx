import React from 'react';

import Icon from '../../../components/AppIcon';

const SocialLoginButtons = ({ onSocialLogin, isLoading, className = '' }) => {
  const socialProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: 'Chrome',
      bgColor: 'bg-white hover:bg-gray-50',
      textColor: 'text-gray-900',
      borderColor: 'border-gray-300'
    },
    {
      id: 'apple',
      name: 'Apple',
      icon: 'Apple',
      bgColor: 'bg-black hover:bg-gray-900',
      textColor: 'text-white',
      borderColor: 'border-black'
    }
  ];

  const handleSocialLogin = (providerId) => {
    if (onSocialLogin) {
      onSocialLogin(providerId);
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-surface text-muted-foreground">
            O continúa con
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {socialProviders.map((provider) => (
          <button
            key={provider.id}
            onClick={() => handleSocialLogin(provider.id)}
            disabled={isLoading}
            className={`
              flex items-center justify-center px-4 py-3 border rounded-lg
              transition-all duration-200 focus-visible-ring
              ${provider.bgColor} ${provider.textColor} ${provider.borderColor}
              disabled:opacity-50 disabled:cursor-not-allowed
              min-h-[44px] font-medium
            `}
            aria-label={`Iniciar sesión con ${provider.name}`}
          >
            <Icon 
              name={provider.icon} 
              size={20} 
              className="mr-2"
            />
            {provider.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SocialLoginButtons;