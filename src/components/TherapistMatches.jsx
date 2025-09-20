import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import Button from './Button';
import Card from './Card';
import { therapists, calculateCompatibility } from '../data/mockData';
import { Sparkles, RefreshCw } from 'lucide-react';

const TherapistMatches = ({ userPreferences, onBookSession, onStartOver }) => {
  const [selectedTherapist, setSelectedTherapist] = useState(null);

  // Calculate matches and sort by compatibility
  const matches = therapists
    .map(therapist => ({
      ...therapist,
      compatibilityScore: calculateCompatibility(userPreferences, therapist)
    }))
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
    .slice(0, 5); // Top 5 matches

  const handleTherapistAction = (therapist) => {
    setSelectedTherapist(therapist);
  };

  const handleBookSession = (therapist) => {
    onBookSession(therapist);
  };

  if (selectedTherapist) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedTherapist(null)}
          >
            ← Back to matches
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-heading mb-2">{selectedTherapist.name}</h2>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-lg font-semibold text-accent">
                {calculateCompatibility(userPreferences, selectedTherapist)}% compatibility match
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <h3 className="font-semibold mb-2">About</h3>
              <p className="text-body">{selectedTherapist.bio}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {selectedTherapist.specialties.map((specialty, index) => (
                  <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Cultural Focus</h3>
              <div className="flex flex-wrap gap-2">
                {selectedTherapist.demographics.map((demo, index) => (
                  <span key={index} className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                    {demo}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Available Session Formats</h3>
              <div className="flex space-x-4">
                {selectedTherapist.sessionFormats.map((format, index) => (
                  <span key={index} className="capitalize text-body">
                    {format} sessions
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Licensing</h3>
              <p className="text-caption">{selectedTherapist.licensingInfo}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              variant="primary" 
              className="flex-1"
              onClick={() => handleBookSession(selectedTherapist)}
            >
              Book a Session
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
            >
              Save for Later
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-heading mb-2">Your Therapist Matches</h2>
        <p className="text-caption mb-4">Based on your preferences, here are your top matches</p>
        <Button 
          variant="ghost" 
          onClick={onStartOver}
          className="flex items-center mx-auto"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Update Preferences
        </Button>
      </div>

      <div className="space-y-4">
        {matches.map((therapist, index) => (
          <div key={therapist.therapistId} className="relative">
            {index === 0 && (
              <div className="absolute -top-2 -right-2 bg-accent text-white text-xs px-2 py-1 rounded-full font-semibold z-10">
                Best Match
              </div>
            )}
            <ProfileCard
              variant="therapist"
              profile={therapist}
              showCompatibility={true}
              compatibilityScore={therapist.compatibilityScore}
              onAction={handleTherapistAction}
              actionLabel="View Profile"
            />
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <Card className="text-center py-12">
          <h3 className="text-lg font-semibold mb-2">No matches found</h3>
          <p className="text-caption mb-4">
            We couldn't find therapists matching your criteria. Try adjusting your preferences.
          </p>
          <Button variant="primary" onClick={onStartOver}>
            Update Preferences
          </Button>
        </Card>
      )}
    </div>
  );
};

export default TherapistMatches;