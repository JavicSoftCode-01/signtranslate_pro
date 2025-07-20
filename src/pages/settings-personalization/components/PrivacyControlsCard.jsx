import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PrivacyControlsCard = ({ isExpanded, onToggle, settings, onSettingsChange }) => {
  const [showDataExport, setShowDataExport] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const retentionOptions = [
    { value: '1day', label: '1 día' },
    { value: '1week', label: '1 semana' },
    { value: '1month', label: '1 mes' },
    { value: '3months', label: '3 meses' },
    { value: '6months', label: '6 meses' },
    { value: '1year', label: '1 año' },
    { value: 'never', label: 'Nunca eliminar' }
  ];

  const autoDeleteOptions = [
    { value: 'never', label: 'Nunca' },
    { value: '1hour', label: '1 hora' },
    { value: '24hours', label: '24 horas' },
    { value: '1week', label: '1 semana' },
    { value: '1month', label: '1 mes' }
  ];

  const handleSelectChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleToggleChange = (key, checked) => {
    onSettingsChange({
      ...settings,
      [key]: checked
    });
  };

  const handleDataExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          // Simulate download
          const data = {
            exportDate: new Date().toISOString(),
            conversations: [
              {
                id: "conv_001",
                date: "2025-01-15T10:30:00Z",
                duration: 120,
                translations: 45,
                participants: ["Usuario", "Sistema"]
              }
            ],
            settings: settings,
            analytics: {
              totalSessions: 156,
              totalTranslations: 2340,
              averageAccuracy: 0.89
            }
          };
          
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `signtranslate-data-${new Date().toISOString().split('T')[0]}.json`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDeleteAllData = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todos tus datos? Esta acción no se puede deshacer.')) {
      // Clear localStorage
      const keysToKeep = ['accessibilityPreferences', 'isAuthenticated'];
      const allKeys = Object.keys(localStorage);
      allKeys.forEach(key => {
        if (!keysToKeep.includes(key)) {
          localStorage.removeItem(key);
        }
      });
      
      alert('Todos los datos han sido eliminados exitosamente.');
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-soft">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus-visible-ring rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="privacy-settings-content"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={20} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Controles de Privacidad</h3>
            <p className="text-sm text-muted-foreground">Gestiona tus datos y privacidad</p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>

      {isExpanded && (
        <div id="privacy-settings-content" className="px-6 pb-6 space-y-6">
          {/* Data Retention */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Database" size={16} className="mr-2 text-primary" />
              Retención de Datos
            </h4>

            <Select
              label="Conservar Historial de Conversaciones"
              description="Tiempo que se mantendrán guardadas las conversaciones"
              options={retentionOptions}
              value={settings.dataRetention}
              onChange={(value) => handleSelectChange('dataRetention', value)}
            />

            <Select
              label="Eliminación Automática de Sesiones"
              description="Eliminar automáticamente conversaciones después de"
              options={autoDeleteOptions}
              value={settings.autoDelete}
              onChange={(value) => handleSelectChange('autoDelete', value)}
            />
          </div>

          {/* Privacy Toggles */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Eye" size={16} className="mr-2 text-secondary" />
              Configuración de Privacidad
            </h4>

            <Checkbox
              label="Análisis de Uso Anónimo"
              description="Permitir recopilación de datos anónimos para mejorar el servicio"
              checked={settings.analyticsOptIn}
              onChange={(e) => handleToggleChange('analyticsOptIn', e.target.checked)}
            />

            <Checkbox
              label="Guardar Grabaciones de Video"
              description="Mantener copias locales de las sesiones de video para revisión"
              checked={settings.saveVideoRecordings}
              onChange={(e) => handleToggleChange('saveVideoRecordings', e.target.checked)}
            />

            <Checkbox
              label="Compartir Datos de Mejora"
              description="Ayudar a mejorar la precisión compartiendo datos de traducción"
              checked={settings.shareImprovementData}
              onChange={(e) => handleToggleChange('shareImprovementData', e.target.checked)}
            />

            <Checkbox
              label="Notificaciones de Privacidad"
              description="Recibir alertas sobre cambios en políticas de privacidad"
              checked={settings.privacyNotifications}
              onChange={(e) => handleToggleChange('privacyNotifications', e.target.checked)}
            />
          </div>

          {/* Data Management */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Download" size={16} className="mr-2 text-accent" />
              Gestión de Datos
            </h4>

            <div className="bg-muted/30 rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Exportar Mis Datos</p>
                  <p className="text-sm text-muted-foreground">
                    Descarga una copia de toda tu información
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDataExport}
                  loading={isExporting}
                  disabled={isExporting}
                  iconName="Download"
                  iconPosition="left"
                >
                  {isExporting ? "Exportando..." : "Exportar"}
                </Button>
              </div>

              {isExporting && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progreso de exportación</span>
                    <span>{exportProgress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${exportProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-error/5 border border-error/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-error mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-error">Zona de Peligro</p>
                  <p className="text-sm text-error/80 mb-3">
                    Eliminar todos los datos de forma permanente. Esta acción no se puede deshacer.
                  </p>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleDeleteAllData}
                    iconName="Trash2"
                    iconPosition="left"
                  >
                    Eliminar Todos los Datos
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Information */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground flex items-center">
              <Icon name="Info" size={16} className="mr-2 text-success" />
              Información de Privacidad
            </h4>

            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span>Todos los datos se procesan localmente en tu dispositivo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span>No se envían videos o audio a servidores externos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span>Cumplimiento total con GDPR y CCPA</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} className="text-success" />
                  <span>Cifrado de extremo a extremo para datos guardados</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                variant="link"
                size="sm"
                className="p-0 h-auto text-primary"
              >
                Política de Privacidad
              </Button>
              <span className="text-muted-foreground">•</span>
              <Button
                variant="link"
                size="sm"
                className="p-0 h-auto text-primary"
              >
                Términos de Servicio
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivacyControlsCard;