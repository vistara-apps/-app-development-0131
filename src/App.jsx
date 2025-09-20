import React, { useState } from 'react';
import AppShell from './components/AppShell';
import WelcomeScreen from './components/WelcomeScreen';
import OnboardingFlow from './components/OnboardingFlow';
import TherapistMatches from './components/TherapistMatches';
import SessionBooking from './components/SessionBooking';
import Card from './components/Card';
import Button from './components/Button';
import { CheckCircle, Calendar, User } from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState('welcome');
  const [userPreferences, setUserPreferences] = useState(null);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleGetStarted = () => {
    setCurrentView('onboarding');
  };

  const handleOnboardingComplete = (preferences) => {
    setUserPreferences(preferences);
    setCurrentView('matches');
  };

  const handleBookSession = (therapist) => {
    setSelectedTherapist(therapist);
    setCurrentView('booking');
  };

  const handleBookingComplete = (booking) => {
    setBookingDetails(booking);
    setCurrentView('confirmation');
  };

  const handleStartOver = () => {
    setCurrentView('onboarding');
    setUserPreferences(null);
    setSelectedTherapist(null);
    setBookingDetails(null);
  };

  const handleBackToMatches = () => {
    setCurrentView('matches');
    setSelectedTherapist(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'welcome':
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
      
      case 'onboarding':
        return <OnboardingFlow onComplete={handleOnboardingComplete} />;
      
      case 'matches':
        return (
          <TherapistMatches 
            userPreferences={userPreferences}
            onBookSession={handleBookSession}
            onStartOver={handleStartOver}
          />
        );
      
      case 'booking':
        return (
          <SessionBooking 
            therapist={selectedTherapist}
            onBack={handleBackToMatches}
            onComplete={handleBookingComplete}
          />
        );
      
      case 'confirmation':
        return (
          <div className="max-w-lg mx-auto text-center animate-slide-up">
            <Card>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              
              <h2 className="text-heading mb-4">Session Booked Successfully!</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold mb-3 text-center">Session Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-text-secondary" />
                    <span>{bookingDetails?.therapist.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-text-secondary" />
                    <span>{bookingDetails?.date} at {bookingDetails?.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-4 h-4 text-text-secondary">💬</span>
                    <span className="capitalize">{bookingDetails?.format} session</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <p className="text-caption mb-4">
                  You'll receive a confirmation email with session details and connection instructions. 
                  Your therapist will also receive notification of your booking.
                </p>
                
                <div className="space-y-2">
                  <Button 
                    variant="primary" 
                    className="w-full"
                    onClick={() => setCurrentView('welcome')}
                  >
                    Return to Home
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={handleStartOver}
                  >
                    Book Another Session
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        );
      
      default:
        return <WelcomeScreen onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <AppShell>
      {renderContent()}
    </AppShell>
  );
};

export default App;