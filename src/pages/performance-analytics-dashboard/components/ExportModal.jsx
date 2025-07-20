import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ isOpen, onClose, onExport }) => {
  const [exportOptions, setExportOptions] = useState({
    metrics: true,
    charts: true,
    progress: true,
    achievements: true,
    history: false
  });
  const [dateRange, setDateRange] = useState('30d');
  const [format, setFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate export
      onExport({ options: exportOptions, dateRange, format });
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleOptionChange = (option, checked) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: checked
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-surface rounded-2xl shadow-soft-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Exportar Informe</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            disabled={isExporting}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Export Options */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Incluir en el informe</h3>
            <div className="space-y-3">
              <Checkbox
                label="Métricas principales"
                description="Estadísticas de traducción y precisión"
                checked={exportOptions.metrics}
                onChange={(e) => handleOptionChange('metrics', e.target.checked)}
              />
              <Checkbox
                label="Gráficos y visualizaciones"
                description="Gráficos de rendimiento y tendencias"
                checked={exportOptions.charts}
                onChange={(e) => handleOptionChange('charts', e.target.checked)}
              />
              <Checkbox
                label="Seguimiento de progreso"
                description="Objetivos y avances de aprendizaje"
                checked={exportOptions.progress}
                onChange={(e) => handleOptionChange('progress', e.target.checked)}
              />
              <Checkbox
                label="Logros y insignias"
                description="Logros desbloqueados y progreso"
                checked={exportOptions.achievements}
                onChange={(e) => handleOptionChange('achievements', e.target.checked)}
              />
              <Checkbox
                label="Historial detallado"
                description="Registro completo de traducciones"
                checked={exportOptions.history}
                onChange={(e) => handleOptionChange('history', e.target.checked)}
              />
            </div>
          </div>

          {/* Date Range */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Período de tiempo</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: '7d', label: '7 días' },
                { value: '30d', label: '30 días' },
                { value: '90d', label: '90 días' },
                { value: '1y', label: '1 año' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDateRange(option.value)}
                  disabled={isExporting}
                  className={`
                    px-3 py-2 text-sm rounded-lg border transition-colors duration-200
                    ${dateRange === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-foreground border-border hover:bg-muted'
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Format */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-3">Formato</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'pdf', label: 'PDF', icon: 'FileText' },
                { value: 'csv', label: 'CSV', icon: 'Table' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFormat(option.value)}
                  disabled={isExporting}
                  className={`
                    flex items-center justify-center px-3 py-2 text-sm rounded-lg border transition-colors duration-200
                    ${format === option.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-foreground border-border hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={option.icon} size={16} className="mr-2" />
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isExporting}
          >
            Cancelar
          </Button>
          <Button
            variant="default"
            onClick={handleExport}
            loading={isExporting}
            disabled={isExporting}
          >
            {isExporting ? 'Exportando...' : 'Exportar'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;