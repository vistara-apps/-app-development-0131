import React from 'react';

const AvatarWithStatus = ({ 
  src, 
  name, 
  status = 'offline', 
  size = 'md' 
}) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };
  
  const statusColors = {
    online: 'bg-green-400',
    offline: 'bg-gray-400',
  };
  
  const statusSizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };
  
  return (
    <div className="relative inline-block">
      <div className={`${sizes[size]} rounded-full overflow-hidden bg-gray-200`}>
        {src ? (
          <img 
            src={src} 
            alt={name || 'Avatar'} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-accent flex items-center justify-center text-white font-semibold">
            {name ? name.charAt(0).toUpperCase() : '?'}
          </div>
        )}
      </div>
      <div className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[status]} rounded-full border-2 border-surface`} />
    </div>
  );
};

export default AvatarWithStatus;