import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthHeader = ({ className = '' }) => {
  return (
    <div className={`text-center mb-8 ${className}`}>
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-soft-lg">
          <Icon name="Languages" size={32} color="white" />
        </div>
      </div>

      {/* App Name & Tagline */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          SignTranslate
          <span className="text-primary ml-2">Pro</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Traducción de lenguaje de señas en tiempo real con IA
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-2xl mx-auto">
        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Video" size={20} className="text-success" />
          </div>
          <span className="text-sm font-medium text-foreground">Tiempo Real</span>
        </div>
        
        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} className="text-primary" />
          </div>
          <span className="text-sm font-medium text-foreground">IA Avanzada</span>
        </div>
        
        <div className="flex flex-col items-center space-y-2 p-4">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Accessibility" size={20} className="text-accent" />
          </div>
          <span className="text-sm font-medium text-foreground">Accesible</span>
        </div>
      </div>
    </div>
  );
};

export default AuthHeader;