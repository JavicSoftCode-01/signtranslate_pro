import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';

const RegisterForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    visualAssistance: false,
    audioAssistance: false,
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.email) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Formato de correo electrónico inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 8) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'La contraseña debe contener al menos una mayúscula, una minúscula y un número';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirmar contraseña es requerido';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'Debes aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Nombre completo"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleInputChange}
        placeholder="Ingresa tu nombre completo"
        error={errors.name}
        required
        disabled={isLoading}
        autoComplete="name"
      />

      <Input
        label="Correo electrónico"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        placeholder="correo@ejemplo.com"
        error={errors.email}
        required
        disabled={isLoading}
        autoComplete="email"
      />

      <Input
        label="Contraseña"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleInputChange}
        placeholder="Crea una contraseña segura"
        description="Mínimo 8 caracteres con mayúscula, minúscula y número"
        error={errors.password}
        required
        disabled={isLoading}
        autoComplete="new-password"
      />

      <Input
        label="Confirmar contraseña"
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleInputChange}
        placeholder="Confirma tu contraseña"
        error={errors.confirmPassword}
        required
        disabled={isLoading}
        autoComplete="new-password"
      />

      <div className="space-y-4">
        <CheckboxGroup 
          label="Preferencias de accesibilidad"
          description="Selecciona las opciones que mejor se adapten a tus necesidades"
        >
          <Checkbox
            label="Asistencia visual (alto contraste, texto grande)"
            name="visualAssistance"
            checked={formData.visualAssistance}
            onChange={handleInputChange}
            disabled={isLoading}
          />
          
          <Checkbox
            label="Asistencia auditiva (notificaciones visuales)"
            name="audioAssistance"
            checked={formData.audioAssistance}
            onChange={handleInputChange}
            disabled={isLoading}
          />
        </CheckboxGroup>

        <Checkbox
          label={
            <span>
              Acepto los{' '}
              <button
                type="button"
                className="text-primary hover:text-primary/80 underline focus-visible-ring rounded"
                onClick={() => window.open('/terms', '_blank')}
              >
                términos y condiciones
              </button>
              {' '}y la{' '}
              <button
                type="button"
                className="text-primary hover:text-primary/80 underline focus-visible-ring rounded"
                onClick={() => window.open('/privacy', '_blank')}
              >
                política de privacidad
              </button>
            </span>
          }
          name="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleInputChange}
          error={errors.agreeToTerms}
          required
          disabled={isLoading}
        />
      </div>

      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={isLoading}
      >
        Crear Cuenta
      </Button>
    </form>
  );
};

export default RegisterForm;