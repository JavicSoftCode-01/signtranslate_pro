import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ 
  selectedCount, 
  onDelete, 
  onExport, 
  onShare, 
  onClearSelection,
  className = '' 
}) => {
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (selectedCount === 0) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete();
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExport = (format) => {
    onExport(format);
    setShowExportOptions(false);
  };

  return (
    <div className={`
      fixed bottom-20 lg:bottom-4 left-4 right-4 lg:left-auto lg:right-4 lg:w-auto
      bg-surface border border-border rounded-xl shadow-soft-xl z-50 ${className}
    `}>
      <div className="p-4">
        <div className="flex items-center justify-between space-x-4">
          {/* Selection Info */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="CheckSquare" size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {selectedCount} conversación{selectedCount !== 1 ? 'es' : ''} seleccionada{selectedCount !== 1 ? 's' : ''}
              </p>
              <button
                onClick={onClearSelection}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Limpiar selección
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Export Dropdown */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExportOptions(!showExportOptions)}
                iconName="Download"
                iconPosition="left"
              >
                Exportar
              </Button>
              
              {showExportOptions && (
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-surface border border-border rounded-lg shadow-soft-lg">
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => handleExport('txt')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="FileText" size={16} className="mr-2" />
                      Texto (.txt)
                    </button>
                    <button
                      onClick={() => handleExport('pdf')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="FileType" size={16} className="mr-2" />
                      PDF (.pdf)
                    </button>
                    <button
                      onClick={() => handleExport('json')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="Code" size={16} className="mr-2" />
                      JSON (.json)
                    </button>
                    <div className="border-t border-border my-1"></div>
                    <button
                      onClick={() => handleExport('all')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md"
                    >
                      <Icon name="Package" size={16} className="mr-2" />
                      Todos los formatos
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Share Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={onShare}
              iconName="Share"
              iconPosition="left"
            >
              Compartir
            </Button>

            {/* Delete Button */}
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              loading={isDeleting}
              disabled={isDeleting}
              iconName="Trash2"
              iconPosition="left"
            >
              Eliminar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;