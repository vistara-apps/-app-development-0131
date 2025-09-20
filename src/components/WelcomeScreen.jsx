import React from 'react';
import Card from './Card';
import Button from './Button';
import { Brain, Users, Clock, Shield, Sparkles, Video } from 'lucide-react';

const WelcomeScreen = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Matching',
      description: 'Our smart algorithm finds therapists that match your specific needs and preferences.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Niche Specialists',
      description: 'Access therapists who specialize in your unique challenges and cultural background.'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Flexible Sessions',
      description: 'Choose from 15-minute check-ins to full 50-minute sessions based on your needs.'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Multiple Formats',
      description: 'Connect via video, audio, or text chat - whatever feels most comfortable.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto text-center animate-fade-in">
      <div className="mb-12">
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-xl">
            <Brain className="w-10 h-10 text-white" />
          </div>
        </div>
        
        <h1 className="text-display mb-4 text-text-primary">
          Find Your Perfect Therapist
        </h1>
        
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Connect instantly with licensed therapists who understand your unique needs. 
          Our AI-powered matching ensures you find the right fit for your mental health journey.
        </p>
        
        <Button 
          variant="primary" 
          size="lg"
          onClick={onGetStarted}
          className="inline-flex items-center space-x-2"
        >
          <span>Get Started</span>
          <Sparkles className="w-5 h-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {features.map((feature, index) => (
          <Card key={index} className="text-center hover:shadow-modal transition-all duration-250">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 text-accent rounded-lg mx-auto mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2 text-text-primary">
              {feature.title}
            </h3>
            <p className="text-caption">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-0">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Shield className="w-6 h-6 text-accent" />
          <span className="text-lg font-semibold text-text-primary">Licensed & Verified</span>
        </div>
        <p className="text-caption max-w-2xl mx-auto">
          All therapists on our platform are licensed professionals who have been carefully vetted 
          to ensure they meet our high standards for quality care and cultural competence.
        </p>
      </Card>
    </div>
  );
};

export default WelcomeScreen;