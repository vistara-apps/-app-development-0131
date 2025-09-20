import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import Select from './Select';
import { issueOptions, demographicOptions, sessionFormatOptions } from '../data/mockData';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    issues: [],
    demographics: [],
    sessionFormats: [],
    urgency: ''
  });

  const handleMultiSelect = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: prev[field].includes(value) 
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete(preferences);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return preferences.issues.length > 0;
      case 2: return preferences.demographics.length > 0;
      case 3: return preferences.sessionFormats.length > 0;
      case 4: return preferences.urgency !== '';
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-heading mb-2">What would you like to work on?</h2>
              <p className="text-caption">Select all issues that apply to you</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {issueOptions.map(option => (
                <label key={option.value} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={preferences.issues.includes(option.value)}
                    onChange={() => handleMultiSelect('issues', option.value)}
                    className="mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-body">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-heading mb-2">Therapist preferences</h2>
              <p className="text-caption">What type of therapist would you feel most comfortable with?</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {demographicOptions.map(option => (
                <label key={option.value} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={preferences.demographics.includes(option.value)}
                    onChange={() => handleMultiSelect('demographics', option.value)}
                    className="mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-body">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-heading mb-2">How would you like to connect?</h2>
              <p className="text-caption">Choose your preferred session formats</p>
            </div>
            
            <div className="space-y-3">
              {sessionFormatOptions.map(option => (
                <label key={option.value} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    checked={preferences.sessionFormats.includes(option.value)}
                    onChange={() => handleMultiSelect('sessionFormats', option.value)}
                    className="mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-body">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-heading mb-2">When do you need support?</h2>
              <p className="text-caption">This helps us prioritize your matches</p>
            </div>
            
            <Select
              value={preferences.urgency}
              onChange={(e) => setPreferences(prev => ({ ...prev, urgency: e.target.value }))}
              options={[
                { value: 'immediate', label: 'I need help right away' },
                { value: 'soon', label: 'Within the next week' },
                { value: 'flexible', label: 'I\'m flexible with timing' },
                { value: 'exploring', label: 'Just exploring options' }
              ]}
              placeholder="Select urgency level"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="max-w-2xl mx-auto animate-slide-up">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-text-secondary">Step {step} of 4</span>
          <span className="text-sm text-text-secondary">{Math.round((step / 4) * 100)}% complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {renderStep()}

      <div className="flex justify-between mt-8">
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={step === 1}
          className="flex items-center"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Button
          variant="primary"
          onClick={handleNext}
          disabled={!isStepValid()}
          className="flex items-center"
        >
          {step === 4 ? 'Find Matches' : 'Next'}
          {step < 4 && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>
      </div>
    </Card>
  );
};

export default OnboardingFlow;