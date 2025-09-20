import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import Select from './Select';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Calendar, Clock, Video, MessageCircle, Phone, CreditCard, Check } from 'lucide-react';

const SessionBooking = ({ therapist, onBack, onComplete }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');
  const [sessionType, setSessionType] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [paid, setPaid] = useState(false);
  const [paymentStep, setPaymentStep] = useState(false);

  const { createSession } = usePaymentContext();

  const sessionTypeOptions = [
    { value: 'short', label: '15-minute Check-in ($25)', price: 25 },
    { value: 'standard', label: '30-minute Focused Session ($50)', price: 50 },
    { value: 'extended', label: '50-minute Full Session ($100)', price: 100 }
  ];

  const formatOptions = therapist.sessionFormats.map(format => ({
    value: format,
    label: format === 'video' ? 'Video Call' : format === 'chat' ? 'Text Chat' : 'Audio Call'
  }));

  const dateOptions = therapist.availability.map(slot => ({
    value: slot.day.toLowerCase(),
    label: slot.day
  }));

  const getTimeOptions = () => {
    const selectedDayData = therapist.availability.find(
      slot => slot.day.toLowerCase() === selectedDate
    );
    return selectedDayData ? selectedDayData.slots.map(time => ({
      value: time,
      label: time
    })) : [];
  };

  const getFormatIcon = (format) => {
    switch (format) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'chat': return <MessageCircle className="w-5 h-5" />;
      case 'audio': return <Phone className="w-5 h-5" />;
      default: return null;
    }
  };

  const getSelectedPrice = () => {
    const type = sessionTypeOptions.find(t => t.value === sessionType);
    return type ? type.price : 0;
  };

  const isFormValid = () => {
    return selectedDate && selectedTime && selectedFormat && sessionType;
  };

  const handlePayment = async () => {
    if (!paid) {
      setIsBooking(true);
      try {
        await createSession();
        setPaid(true);
        setPaymentStep(false);
        // Auto-complete booking after successful payment
        setTimeout(() => {
          handleCompleteBooking();
        }, 2000);
      } catch (error) {
        console.error('Payment failed:', error);
        alert('Payment failed. Please try again.');
      } finally {
        setIsBooking(false);
      }
    }
  };

  const handleCompleteBooking = () => {
    const bookingDetails = {
      therapist,
      date: selectedDate,
      time: selectedTime,
      format: selectedFormat,
      type: sessionType,
      price: getSelectedPrice(),
      sessionId: `session_${Date.now()}`
    };
    onComplete(bookingDetails);
  };

  const handleProceedToPayment = () => {
    if (isFormValid()) {
      setPaymentStep(true);
    }
  };

  if (paymentStep) {
    return (
      <Card className="max-w-lg mx-auto animate-slide-up">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-heading mb-2">Complete Your Booking</h2>
          <p className="text-caption">Secure payment via Base wallet</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Session Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Therapist:</span>
                <span>{therapist.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Date & Time:</span>
                <span>{selectedDate} at {selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <div className="flex items-center">
                  {getFormatIcon(selectedFormat)}
                  <span className="ml-1 capitalize">{selectedFormat}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span>Type:</span>
                <span>{sessionTypeOptions.find(t => t.value === sessionType)?.label}</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>${getSelectedPrice()}</span>
              </div>
            </div>
          </div>
        </div>

        {paid ? (
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-green-600 mb-2">Payment Successful!</h3>
            <p className="text-caption mb-4">Your session has been booked. You'll receive confirmation details shortly.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <Button
              variant="primary"
              className="w-full"
              onClick={handlePayment}
              disabled={isBooking}
            >
              {isBooking ? 'Processing Payment...' : `Pay $${getSelectedPrice()} with Base Wallet`}
            </Button>

            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setPaymentStep(false)}
            >
              Back to Booking Details
            </Button>
          </div>
        )}
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← Back to Profile
        </Button>
      </div>

      <Card className="animate-slide-up">
        <div className="text-center mb-6">
          <h2 className="text-heading mb-2">Book a Session</h2>
          <p className="text-caption">Schedule your session with {therapist.name}</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Session Type
            </label>
            <div className="space-y-2">
              {sessionTypeOptions.map(option => (
                <label key={option.value} className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="sessionType"
                      value={option.value}
                      checked={sessionType === option.value}
                      onChange={(e) => setSessionType(e.target.value)}
                      className="mr-3 text-primary focus:ring-primary"
                    />
                    <span className="text-body">{option.label}</span>
                  </div>
                  <span className="text-primary font-semibold">${option.price}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Preferred Date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedTime(''); // Reset time when date changes
              }}
              options={dateOptions}
              placeholder="Select a day"
            />

            <Select
              label="Time Slot"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              options={getTimeOptions()}
              placeholder="Select a time"
              disabled={!selectedDate}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Session Format
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {formatOptions.map(option => (
                <label key={option.value} className="flex items-center justify-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="format"
                    value={option.value}
                    checked={selectedFormat === option.value}
                    onChange={(e) => setSelectedFormat(e.target.value)}
                    className="sr-only"
                  />
                  <div className={`flex flex-col items-center space-y-2 ${selectedFormat === option.value ? 'text-primary' : 'text-text-secondary'}`}>
                    {getFormatIcon(option.value)}
                    <span className="text-sm font-medium">{option.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleProceedToPayment}
            disabled={!isFormValid()}
          >
            Proceed to Payment
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={onBack}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SessionBooking;