import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTracker = ({ 
  title, 
  items = [], 
  showProgress = true,
  className = '' 
}) => {
  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-error';
  };

  const getProgressTextColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className={`bg-surface border border-border rounded-xl p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <Icon name="Target" size={20} className="text-primary" />
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {item.icon && (
                  <Icon name={item.icon} size={16} className="text-muted-foreground" />
                )}
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                {showProgress && (
                  <span className={`text-sm font-medium ${getProgressTextColor(item.progress)}`}>
                    {item.progress}%
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  {item.current}/{item.total}
                </span>
              </div>
            </div>

            {showProgress && (
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(item.progress)}`}
                  style={{ width: `${Math.min(item.progress, 100)}%` }}
                />
              </div>
            )}

            {item.description && (
              <p className="text-xs text-muted-foreground">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressTracker;