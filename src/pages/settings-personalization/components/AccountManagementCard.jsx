import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AccountManagementCard = ({ isExpanded, onToggle, settings, onSettingsChange }) => {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'María González',
    email: 'maria.gonzalez@email.com',
    phone: '+34 612 345 678',
    language: 'es',
    timezone: 'Europe/Madrid'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const languageOptions = [
    { value: 'es', label: 'Español' },
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' }
  ];

  const timezoneOptions = [
    { value: 'Europe/Madrid', label: 'Madrid (GMT+1)' },
    { value: 'Europe/London', label: 'Londres (GMT+0)' },
    { value: 'America/New_York', label: 'Nueva York (GMT-5)' },
    { value: 'America/Los_Angeles', label: 'Los Ángeles (GMT-8)' },
    { value: 'Asia/Tokyo', label: 'Tokio (GMT+9)' }
  ];

  const subscriptionPlans = [
    {
      name: 'Básico',
      price: 'Gratis',
      features: ['Traducción básica', 'Historial limitado', 'Soporte por email'],
      current: false
    },
    {
      name: 'Pro',
      price: '€9.99/mes',
      features: ['Traducción avanzada', 'Historial ilimitado', 'Soporte prioritario', 'Análisis detallado'],
      current: true
    },
    {
      name: 'Empresarial',
      price: '€29.99/mes',
      features: ['Todas las funciones Pro', 'API personalizada', 'Soporte 24/7', 'Integración empresarial'],
      current: false
    }
  ];

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleToggleChange = (key, checked) => {
    onSettingsChange({
      ...settings,
      [key]: checked
    });
  };

  const validateProfile = () => {
    const newErrors = {};
    
    if (!profileData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    
    if (!profileData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(profileData.email)) {
      newErrors.email = 'Formato de email inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = () => {
    const newErrors = {};
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Contraseña actual requerida';
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'Nueva contraseña requerida';
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveProfile = () => {
    if (validateProfile()) {
      setIsEditingProfile(false);
      // Here you would typically save to backend
      console.log('Profile saved:', profileData);
    }
  };

  const handleChangePassword = () => {
    if (validatePassword()) {
      setIsChangingPassword(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      // Here you would typically save to backend
      console.log('Password changed');
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-soft">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus-visible-ring rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="account-settings-content"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="User" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Gestión de Cuenta</h3>
            <p className="text-sm text-muted-foreground">Perfil, suscripción y seguridad</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>

      {isExpanded && (
        <div id="account-settings-content" className="px-6 pb-6 space-y-6">
          {/* Profile Information */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-foreground flex items-center">
                <Icon name="User" size={16} className="mr-2 text-primary" />
                Información del Perfil
              </h4>
              <Button
                variant={isEditingProfile ? "default" : "outline"}
                size="sm"
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                iconName={isEditingProfile ? "Check" : "Edit"}
                iconPosition="left"
              >
                {isEditingProfile ? "Guardar" : "Editar"}
              </Button>
            </div>

            {isEditingProfile ? (
              <div className="space-y-4">
                <Input
                  label="Nombre completo"
                  type="text"
                  value={profileData.name}
                  onChange={(e) => handleProfileChange('name', e.target.value)}
                  error={errors.name}
                  required
                />
                
                <Input
                  label="Correo electrónico"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                  error={errors.email}
                  required
                />
                
                <Input
                  label="Teléfono"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleProfileChange('phone', e.target.value)}
                  placeholder="+34 XXX XXX XXX"
                />

                <Select
                  label="Idioma preferido"
                  options={languageOptions}
                  value={profileData.language}
                  onChange={(value) => handleProfileChange('language', value)}
                />

                <Select
                  label="Zona horaria"
                  options={timezoneOptions}
                  value={profileData.timezone}
                  onChange={(value) => handleProfileChange('timezone', value)}
                />

                <div className="flex space-x-2">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleSaveProfile}
                    iconName="Check"
                    iconPosition="left"
                  >
                    Guardar Cambios
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingProfile(false)}
                    iconName="X"
                    iconPosition="left"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-primary-foreground font-semibold">
                      {profileData.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{profileData.name}</p>
                    <p className="text-sm text-muted-foreground">{profileData.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Teléfono:</span>
                    <span className="ml-2 text-foreground">{profileData.phone}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Idioma:</span>
                    <span className="ml-2 text-foreground">
                      {languageOptions.find(l => l.value === profileData.language)?.label}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Password Change */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-foreground flex items-center">
                <Icon name="Lock" size={16} className="mr-2 text-secondary" />
                Seguridad
              </h4>
              <Button
                variant={isChangingPassword ? "default" : "outline"}
                size="sm"
                onClick={() => setIsChangingPassword(!isChangingPassword)}
                iconName={isChangingPassword ? "X" : "Key"}
                iconPosition="left"
              >
                {isChangingPassword ? "Cancelar" : "Cambiar Contraseña"}
              </Button>
            </div>

            {isChangingPassword && (
              <div className="space-y-4">
                <Input
                  label="Contraseña actual"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                  error={errors.currentPassword}
                  required
                />
                
                <Input
                  label="Nueva contraseña"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                  error={errors.newPassword}
                  required
                />
                
                <Input
                  label="Confirmar nueva contraseña"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                  error={errors.confirmPassword}
                  required
                />

                <Button
                  variant="default"
                  size="sm"
                  onClick={handleChangePassword}
                  iconName="Check"
                  iconPosition="left"
                  fullWidth
                >
                  Cambiar Contraseña
                </Button>
              </div>
            )}
          </div>

          {/* Subscription Status */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="CreditCard" size={16} className="mr-2 text-accent" />
              Estado de Suscripción
            </h4>

            <div className="grid gap-4">
              {subscriptionPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`
                    p-4 rounded-lg border transition-all duration-200
                    ${plan.current 
                      ? 'bg-primary/5 border-primary/20' :'bg-surface border-border'
                    }
                  `}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h5 className="font-semibold text-foreground">{plan.name}</h5>
                      {plan.current && (
                        <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                          Actual
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-foreground">{plan.price}</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1 mb-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {!plan.current && (
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                    >
                      {index > 1 ? 'Actualizar' : 'Cambiar Plan'}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Bell" size={16} className="mr-2 text-warning" />
              Preferencias de Notificación
            </h4>

            <Checkbox
              label="Notificaciones por Email"
              description="Recibir actualizaciones y noticias por correo electrónico"
              checked={settings.emailNotifications}
              onChange={(e) => handleToggleChange('emailNotifications', e.target.checked)}
            />

            <Checkbox
              label="Notificaciones Push"
              description="Recibir notificaciones en el navegador"
              checked={settings.pushNotifications}
              onChange={(e) => handleToggleChange('pushNotifications', e.target.checked)}
            />

            <Checkbox
              label="Recordatorios de Uso"
              description="Recibir recordatorios para usar la aplicación regularmente"
              checked={settings.usageReminders}
              onChange={(e) => handleToggleChange('usageReminders', e.target.checked)}
            />

            <Checkbox
              label="Actualizaciones de Producto"
              description="Ser notificado sobre nuevas funciones y mejoras"
              checked={settings.productUpdates}
              onChange={(e) => handleToggleChange('productUpdates', e.target.checked)}
            />
          </div>

          {/* Account Actions */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Settings" size={16} className="mr-2 text-error" />
              Acciones de Cuenta
            </h4>

            <div className="space-y-3">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                fullWidth
              >
                Descargar Datos de Cuenta
              </Button>

              <Button
                variant="outline"
                size="sm"
                iconName="Pause"
                iconPosition="left"
                fullWidth
              >
                Suspender Cuenta Temporalmente
              </Button>

              <Button
                variant="destructive"
                size="sm"
                iconName="Trash2"
                iconPosition="left"
                fullWidth
              >
                Eliminar Cuenta Permanentemente
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountManagementCard;