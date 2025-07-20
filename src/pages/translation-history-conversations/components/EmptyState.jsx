import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ 
  type = 'no-conversations', 
  searchQuery = '', 
  onClearSearch, 
  onStartTranslation,
  className = '' 
}) => {
  const getEmptyStateConfig = () => {
    switch (type) {
      case 'no-conversations':
        return {
          icon: 'MessageSquare',
          title: 'No hay conversaciones',
          description: 'Aún no tienes ninguna conversación guardada. Comienza tu primera traducción para ver el historial aquí.',
          actionLabel: 'Comenzar traducción',
          onAction: onStartTranslation
        };
      case 'no-search-results':
        return {
          icon: 'Search',
          title: 'No se encontraron resultados',
          description: `No encontramos conversaciones que coincidan con "${searchQuery}". Intenta con otros términos de búsqueda.`,
          actionLabel: 'Limpiar búsqueda',
          onAction: onClearSearch
        };
      case 'no-filtered-results':
        return {
          icon: 'Filter',
          title: 'No hay resultados con estos filtros',
          description: 'No encontramos conversaciones que coincidan con los filtros aplicados. Intenta ajustar los criterios de búsqueda.',
          actionLabel: 'Limpiar filtros',
          onAction: onClearSearch
        };
      case 'loading-error':
        return {
          icon: 'AlertCircle',
          title: 'Error al cargar conversaciones',
          description: 'Hubo un problema al cargar tu historial de conversaciones. Por favor, intenta de nuevo.',
          actionLabel: 'Reintentar',
          onAction: onStartTranslation
        };
      default:
        return {
          icon: 'MessageSquare',
          title: 'Sin contenido',
          description: 'No hay contenido disponible en este momento.',
          actionLabel: 'Actualizar',
          onAction: onStartTranslation
        };
    }
  };

  const config = getEmptyStateConfig();

  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}>
      {/* Icon */}
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon 
          name={config.icon} 
          size={32} 
          className="text-muted-foreground" 
        />
      </div>

      {/* Content */}
      <div className="max-w-md space-y-4">
        <h3 className="text-xl font-semibold text-foreground">
          {config.title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {config.description}
        </p>

        {/* Action Button */}
        {config.onAction && (
          <div className="pt-4">
            <Button
              variant="default"
              onClick={config.onAction}
              iconName={type === 'no-conversations' ? 'Plus' : type === 'loading-error' ? 'RefreshCw' : 'X'}
              iconPosition="left"
            >
              {config.actionLabel}
            </Button>
          </div>
        )}
      </div>

      {/* Additional Help Text */}
      {type === 'no-conversations' && (
        <div className="mt-8 p-4 bg-muted/30 rounded-lg max-w-md">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground text-left">
              <p className="font-medium text-foreground mb-1">Consejo:</p>
              <p>
                Tus conversaciones se guardarán automáticamente cuando uses la función de traducción en tiempo real. 
                Podrás revisarlas, buscar contenido específico y exportarlas cuando lo necesites.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search Tips */}
      {type === 'no-search-results' && (
        <div className="mt-8 p-4 bg-muted/30 rounded-lg max-w-md">
          <div className="text-sm text-muted-foreground text-left">
            <p className="font-medium text-foreground mb-2">Consejos de búsqueda:</p>
            <ul className="space-y-1 list-disc list-inside">
              <li>Usa palabras clave específicas</li>
              <li>Intenta con sinónimos</li>
              <li>Verifica la ortografía</li>
              <li>Usa términos más generales</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmptyState;