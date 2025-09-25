'use client';

import { useState } from 'react';
import { MapPin, AlertCircle } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

interface LocationPermissionPromptProps {
  onPermissionGranted: (position: GeolocationPosition) => void;
  onPermissionDenied: () => void;
}

export function LocationPermissionPrompt({ 
  onPermissionGranted, 
  onPermissionDenied 
}: LocationPermissionPromptProps) {
  const [isRequesting, setIsRequesting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = async () => {
    setIsRequesting(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setIsRequesting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsRequesting(false);
        onPermissionGranted(position);
      },
      (error) => {
        setIsRequesting(false);
        let errorMessage = 'Unable to get your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location services.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
        }
        
        setError(errorMessage);
        onPermissionDenied();
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  return (
    <div className="glass-card p-8 rounded-lg text-center max-w-md mx-auto">
      <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
        <MapPin className="w-8 h-8 text-accent" />
      </div>
      
      <h2 className="text-xl font-semibold text-fg mb-4">
        Enable Location Access
      </h2>
      
      <p className="text-text-secondary mb-6">
        QuickGig needs your location to show you nearby micro-jobs and send relevant notifications.
      </p>

      {error && (
        <div className="flex items-center space-x-2 text-red-400 bg-red-500 bg-opacity-10 p-3 rounded-md mb-4">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <div className="space-y-3">
        <PrimaryButton
          onClick={requestLocation}
          loading={isRequesting}
          className="w-full"
        >
          {isRequesting ? 'Getting Location...' : 'Allow Location Access'}
        </PrimaryButton>
        
        <button
          onClick={onPermissionDenied}
          className="w-full text-text-secondary hover:text-fg transition-colors duration-200 text-sm"
        >
          Skip for now
        </button>
      </div>

      <div className="mt-6 text-xs text-text-secondary">
        <p>Your location is only used to find nearby jobs and is never shared with job posters until you accept a job.</p>
      </div>
    </div>
  );
}
