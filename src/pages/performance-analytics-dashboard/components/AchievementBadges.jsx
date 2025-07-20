import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = ({ achievements = [], className = '' }) => {
  const getBadgeColor = (tier) => {
    switch (tier) {
      case 'gold':
        return 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white';
      case 'silver':
        return 'bg-gradient-to-br from-gray-300 to-gray-500 text-white';
      case 'bronze':
        return 'bg-gradient-to-br from-amber-600 to-amber-800 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'accuracy':
        return 'Target';
      case 'speed':
        return 'Zap';
      case 'consistency':
        return 'Calendar';
      case 'vocabulary':
        return 'BookOpen';
      case 'milestone':
        return 'Trophy';
      default:
        return 'Award';
    }
  };

  return (
    <div className={`bg-surface border border-border rounded-xl p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Logros</h3>
        <Icon name="Award" size={20} className="text-primary" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className={`
              relative p-3 rounded-lg text-center transition-all duration-200 hover:scale-105
              ${getBadgeColor(achievement.tier)}
              ${achievement.unlocked ? 'shadow-soft-md' : 'opacity-50'}
            `}
          >
            <div className="flex flex-col items-center space-y-2">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center
                ${achievement.unlocked ? 'bg-white/20' : 'bg-black/10'}
              `}>
                <Icon 
                  name={getBadgeIcon(achievement.type)} 
                  size={16} 
                  className={achievement.unlocked ? 'text-white' : 'text-muted-foreground'}
                />
              </div>
              
              <div>
                <h4 className={`text-xs font-semibold ${achievement.unlocked ? 'text-white' : 'text-muted-foreground'}`}>
                  {achievement.title}
                </h4>
                <p className={`text-xs ${achievement.unlocked ? 'text-white/80' : 'text-muted-foreground/60'}`}>
                  {achievement.description}
                </p>
              </div>
            </div>

            {achievement.unlocked && achievement.unlockedDate && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={10} className="text-white" />
              </div>
            )}

            {!achievement.unlocked && achievement.progress && (
              <div className="mt-2">
                <div className="w-full bg-black/20 rounded-full h-1">
                  <div
                    className="h-1 bg-white/60 rounded-full transition-all duration-300"
                    style={{ width: `${achievement.progress}%` }}
                  />
                </div>
                <p className="text-xs text-white/60 mt-1">
                  {achievement.progress}%
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {achievements.filter(a => a.unlocked).length === 0 && (
        <div className="text-center py-8">
          <Icon name="Award" size={48} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">
            ¡Comienza a usar la aplicación para desbloquear logros!
          </p>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;