import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SearchFilterBar = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFiltersChange, 
  onClearFilters,
  className = '' 
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const filterPanelRef = useRef(null);

  const modeOptions = [
    { value: 'all', label: 'Todos los modos' },
    { value: 'visual-to-text', label: 'Visual a Texto' },
    { value: 'audio-to-text', label: 'Audio a Texto' },
    { value: 'bidirectional', label: 'Bidireccional' }
  ];

  const confidenceOptions = [
    { value: 'all', label: 'Todas las confianzas' },
    { value: 'high', label: 'Alta (80%+)' },
    { value: 'medium', label: 'Media (60-79%)' },
    { value: 'low', label: 'Baja (<60%)' }
  ];

  const durationOptions = [
    { value: 'all', label: 'Todas las duraciones' },
    { value: 'short', label: 'Corta (<2 min)' },
    { value: 'medium', label: 'Media (2-10 min)' },
    { value: 'long', label: 'Larga (>10 min)' }
  ];

  useEffect(() => {
    let count = 0;
    if (filters.mode && filters.mode !== 'all') count++;
    if (filters.confidence && filters.confidence !== 'all') count++;
    if (filters.duration && filters.duration !== 'all') count++;
    if (filters.dateFrom || filters.dateTo) count++;
    setActiveFiltersCount(count);
  }, [filters]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterPanelRef.current && !filterPanelRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };

    if (isFilterOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isFilterOpen]);

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleClearAll = () => {
    onClearFilters();
    setIsFilterOpen(false);
  };

  return (
    <div className={`bg-surface border-b border-border ${className}`}>
      <div className="p-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Input
            type="search"
            placeholder="Buscar en conversaciones..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Limpiar búsqueda"
            >
              <Icon name="X" size={16} />
            </button>
          )}
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            iconName="Filter"
            iconPosition="left"
            className="relative"
          >
            Filtros
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </Button>

          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              iconName="X"
              iconPosition="left"
            >
              Limpiar filtros
            </Button>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {isFilterOpen && (
        <div 
          ref={filterPanelRef}
          className="border-t border-border bg-muted/30 p-4 space-y-4"
        >
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              label="Fecha desde"
              value={filters.dateFrom || ''}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
            />
            <Input
              type="date"
              label="Fecha hasta"
              value={filters.dateTo || ''}
              onChange={(e) => handleFilterChange('dateTo', e.target.value)}
            />
          </div>

          {/* Filter Selects */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Modo de traducción"
              options={modeOptions}
              value={filters.mode || 'all'}
              onChange={(value) => handleFilterChange('mode', value)}
            />

            <Select
              label="Nivel de confianza"
              options={confidenceOptions}
              value={filters.confidence || 'all'}
              onChange={(value) => handleFilterChange('confidence', value)}
            />

            <Select
              label="Duración"
              options={durationOptions}
              value={filters.duration || 'all'}
              onChange={(value) => handleFilterChange('duration', value)}
            />
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-end space-x-2 pt-2 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFilterOpen(false)}
            >
              Cerrar
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setIsFilterOpen(false)}
            >
              Aplicar filtros
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilterBar;