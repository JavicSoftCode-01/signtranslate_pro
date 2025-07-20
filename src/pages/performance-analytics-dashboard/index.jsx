import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import AccessibilityToolbar from '../../components/ui/AccessibilityToolbar';
import MetricCard from './components/MetricCard';
import ChartContainer from './components/ChartContainer';
import ProgressTracker from './components/ProgressTracker';
import AchievementBadges from './components/AchievementBadges';
import ExportModal from './components/ExportModal';

const PerformanceAnalyticsDashboard = () => {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [accessibilityVisible, setAccessibilityVisible] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Mock data for metrics
  const metricsData = [
    {
      title: "Traducciones esta semana",
      value: "247",
      change: 12.5,
      changeType: "positive",
      icon: "Languages",
      description: "Promedio de 35 traducciones por día"
    },
    {
      title: "Puntuación de confianza promedio",
      value: "87.3",
      unit: "%",
      change: 5.2,
      changeType: "positive",
      icon: "Target",
      description: "Mejora constante en precisión"
    },
    {
      title: "Modo más usado",
      value: "Visual-Texto",
      change: -2.1,
      changeType: "negative",
      icon: "Eye",
      description: "68% del tiempo total de uso"
    },
    {
      title: "Velocidad de traducción",
      value: "2.4",
      unit: "seg",
      change: 8.7,
      changeType: "positive",
      icon: "Zap",
      description: "Tiempo promedio por traducción"
    }
  ];

  // Mock data for charts
  const translationFrequencyData = [
    { date: "Lun", value: 32 },
    { date: "Mar", value: 45 },
    { date: "Mié", value: 28 },
    { date: "Jue", value: 52 },
    { date: "Vie", value: 38 },
    { date: "Sáb", value: 25 },
    { date: "Dom", value: 27 }
  ];

  const confidenceScoreData = [
    { category: "Saludos", value: 95 },
    { category: "Números", value: 88 },
    { category: "Emociones", value: 82 },
    { category: "Acciones", value: 79 },
    { category: "Objetos", value: 85 }
  ];

  const emotionDetectionData = [
    { name: "Feliz", value: 45 },
    { name: "Neutral", value: 30 },
    { name: "Concentrado", value: 15 },
    { name: "Confundido", value: 7 },
    { name: "Frustrado", value: 3 }
  ];

  // Mock data for progress tracking
  const progressItems = [
    {
      label: "Vocabulario de señas",
      current: 156,
      total: 200,
      progress: 78,
      icon: "BookOpen",
      description: "44 nuevas señas este mes"
    },
    {
      label: "Velocidad de traducción",
      current: 24,
      total: 30,
      progress: 80,
      icon: "Zap",
      description: "Objetivo: &lt;2 segundos promedio"
    },
    {
      label: "Precisión general",
      current: 87,
      total: 95,
      progress: 92,
      icon: "Target",
      description: "8% de mejora este trimestre"
    },
    {
      label: "Días consecutivos",
      current: 12,
      total: 30,
      progress: 40,
      icon: "Calendar",
      description: "Racha actual de uso diario"
    }
  ];

  // Mock data for achievements
  const achievementsData = [
    {
      title: "Primera Traducción",
      description: "Completaste tu primera traducción",
      type: "milestone",
      tier: "bronze",
      unlocked: true,
      unlockedDate: "2024-07-01"
    },
    {
      title: "Precisión Experta",
      description: "90% de precisión por 7 días",
      type: "accuracy",
      tier: "gold",
      unlocked: true,
      unlockedDate: "2024-07-15"
    },
    {
      title: "Velocista",
      description: "Traducción en &lt;2 segundos",
      type: "speed",
      tier: "silver",
      unlocked: true,
      unlockedDate: "2024-07-10"
    },
    {
      title: "Constancia",
      description: "30 días consecutivos",
      type: "consistency",
      tier: "gold",
      unlocked: false,
      progress: 40
    },
    {
      title: "Vocabulario Rico",
      description: "200 señas aprendidas",
      type: "vocabulary",
      tier: "silver",
      unlocked: false,
      progress: 78
    },
    {
      title: "Maestro Traductor",
      description: "1000 traducciones completadas",
      type: "milestone",
      tier: "gold",
      unlocked: false,
      progress: 25
    }
  ];

  const handleExport = (exportData) => {
    console.log('Exporting data:', exportData);
    // Here you would implement the actual export functionality
  };

  const handleMetricCardClick = (metric) => {
    console.log('Metric card clicked:', metric);
    // Here you would implement detailed view navigation
  };

  useEffect(() => {
    document.title = "Panel de Análisis de Rendimiento - SignTranslate Pro";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar Spacing */}
      <div className="lg:pl-60">
        {/* Header */}
        <header className="bg-surface border-b border-border px-4 py-4 lg:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Panel de Análisis</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Seguimiento de tu progreso y rendimiento en traducciones
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExportModalOpen(true)}
                iconName="Download"
                iconPosition="left"
              >
                Exportar
              </Button>
              <div className="hidden sm:flex items-center space-x-1 bg-muted rounded-lg p-1">
                {[
                  { value: 'week', label: 'Semana' },
                  { value: 'month', label: 'Mes' },
                  { value: 'quarter', label: 'Trimestre' }
                ].map((period) => (
                  <button
                    key={period.value}
                    onClick={() => setSelectedPeriod(period.value)}
                    className={`
                      px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-200
                      ${selectedPeriod === period.value
                        ? 'bg-surface text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                      }
                    `}
                  >
                    {period.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 lg:p-6 pb-20 lg:pb-6">
          {/* Key Metrics Grid */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Métricas Principales</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metricsData.map((metric, index) => (
                <MetricCard
                  key={index}
                  {...metric}
                  onClick={() => handleMetricCardClick(metric)}
                />
              ))}
            </div>
          </section>

          {/* Charts Section */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Análisis Detallado</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartContainer
                title="Frecuencia de Traducciones"
                type="line"
                data={translationFrequencyData}
                height={250}
              />
              <ChartContainer
                title="Puntuación de Confianza por Categoría"
                type="bar"
                data={confidenceScoreData}
                height={250}
                showDateRange={false}
              />
            </div>
            <div className="mt-6">
              <ChartContainer
                title="Patrones de Detección de Emociones"
                type="pie"
                data={emotionDetectionData}
                height={300}
                showDateRange={false}
              />
            </div>
          </section>

          {/* Progress and Achievements */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ProgressTracker
              title="Seguimiento de Progreso"
              items={progressItems}
            />
            <AchievementBadges achievements={achievementsData} />
          </section>

          {/* Performance Insights */}
          <section className="mb-8">
            <div className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Insights de Rendimiento</h3>
                <Icon name="TrendingUp" size={20} className="text-primary" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center mt-0.5">
                      <Icon name="CheckCircle" size={16} className="text-success" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Mejora Constante</h4>
                      <p className="text-sm text-muted-foreground">
                        Tu precisión ha mejorado un 15% en las últimas 4 semanas. ¡Excelente progreso!
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center mt-0.5">
                      <Icon name="AlertTriangle" size={16} className="text-warning" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Área de Oportunidad</h4>
                      <p className="text-sm text-muted-foreground">
                        Las traducciones de emociones tienen menor precisión. Considera practicar más expresiones faciales.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-0.5">
                      <Icon name="Target" size={16} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Objetivo Próximo</h4>
                      <p className="text-sm text-muted-foreground">
                        Estás a solo 8 puntos de alcanzar el 95% de precisión general. ¡Sigue así!
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center mt-0.5">
                      <Icon name="Calendar" size={16} className="text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Patrón de Uso</h4>
                      <p className="text-sm text-muted-foreground">
                        Usas más la aplicación entre las 2-4 PM. Tu rendimiento es mejor en estas horas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Navigation */}
      <BottomTabNavigation />

      {/* Accessibility Toolbar */}
      <AccessibilityToolbar
        isVisible={accessibilityVisible}
        onToggle={() => setAccessibilityVisible(!accessibilityVisible)}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
      />
    </div>
  );
};

export default PerformanceAnalyticsDashboard;