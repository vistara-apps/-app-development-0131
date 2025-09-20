import React from 'react';
import Card from './Card';
import AvatarWithStatus from './AvatarWithStatus';
import Button from './Button';
import { Star, Clock, MessageCircle, Video, Phone } from 'lucide-react';

const ProfileCard = ({ 
  variant = 'therapist', 
  profile, 
  onAction,
  actionLabel = 'Connect',
  showCompatibility = false,
  compatibilityScore = 0
}) => {
  const getSessionFormatIcon = (format) => {
    switch (format) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'chat': return <MessageCircle className="w-4 h-4" />;
      case 'audio': return <Phone className="w-4 h-4" />;
      default: return null;
    }
  };

  if (variant === 'therapist') {
    return (
      <Card className="hover:shadow-modal transition-all duration-250 animate-fade-in">
        <div className="flex items-start space-x-4">
          <AvatarWithStatus 
            src={profile.avatar} 
            name={profile.name} 
            status={profile.available ? 'online' : 'offline'}
            size="lg"
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-text-primary truncate">
                {profile.name}
              </h3>
              {showCompatibility && (
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-text-primary">
                    {compatibilityScore}% match
                  </span>
                </div>
              )}
            </div>
            
            <p className="text-caption mb-3 line-clamp-2">
              {profile.bio}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {profile.specialties?.slice(0, 3).map((specialty, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
                >
                  {specialty}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-caption">
                {profile.sessionFormats?.map((format, index) => (
                  <div key={index} className="flex items-center space-x-1">
                    {getSessionFormatIcon(format)}
                    <span className="capitalize">{format}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => onAction?.(profile)}
              >
                {actionLabel}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="text-center">
        <AvatarWithStatus 
          src={profile.avatar} 
          name={profile.name} 
          size="lg"
        />
        <h3 className="mt-3 text-lg font-semibold text-text-primary">
          {profile.name}
        </h3>
        <p className="text-caption">{profile.email}</p>
      </div>
    </Card>
  );
};

export default ProfileCard;