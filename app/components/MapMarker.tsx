'use client';

import { Job } from '@/lib/types';
import { MapPin, CheckCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface MapMarkerProps {
  job: Job;
  variant?: 'available' | 'claimed';
  onClick?: (jobId: string) => void;
}

export function MapMarker({ job, variant = 'available', onClick }: MapMarkerProps) {
  const isAvailable = variant === 'available' && job.status === 'open';
  const isClaimed = variant === 'claimed' || job.status === 'accepted';

  return (
    <div 
      className={`relative cursor-pointer transform hover:scale-110 transition-transform duration-200 ${
        onClick ? 'cursor-pointer' : 'cursor-default'
      }`}
      onClick={() => onClick?.(job.jobId)}
    >
      {/* Marker Pin */}
      <div className={`relative ${isAvailable ? 'text-accent' : 'text-green-500'}`}>
        <MapPin className="w-8 h-8 drop-shadow-lg" fill="currentColor" />
        {isClaimed && (
          <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-green-500 bg-bg rounded-full" />
        )}
      </div>
      
      {/* Job Info Popup */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className="glass-card p-3 rounded-lg shadow-xl min-w-48">
          <div className="text-sm font-semibold text-fg mb-1">{job.title}</div>
          <div className="text-xs text-text-secondary mb-2">{job.category}</div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-accent">{formatCurrency(job.reward)}</span>
            <span className="text-xs text-text-secondary">
              {job.status === 'open' ? 'Available' : 'Claimed'}
            </span>
          </div>
          
          {/* Arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2">
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-surface"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
