'use client';

import { Job } from '@/lib/types';
import { formatCurrency, formatDuration, formatDistance, getUrgencyColor, timeAgo } from '@/lib/utils';
import { Clock, MapPin, DollarSign, User, CheckCircle } from 'lucide-react';

interface JobListItemProps {
  job: Job;
  variant?: 'compact' | 'expanded';
  onAccept?: (jobId: string) => void;
  onViewDetails?: (jobId: string) => void;
}

export function JobListItem({ 
  job, 
  variant = 'expanded', 
  onAccept, 
  onViewDetails 
}: JobListItemProps) {
  const isAccepted = job.status === 'accepted';
  const isCompleted = job.status === 'completed';

  if (variant === 'compact') {
    return (
      <div 
        className="job-card cursor-pointer"
        onClick={() => onViewDetails?.(job.jobId)}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <div className={`w-2 h-2 rounded-full ${getUrgencyColor(job.urgency)}`} />
              <h3 className="text-sm font-medium text-fg truncate">{job.title}</h3>
            </div>
            <div className="flex items-center space-x-4 text-xs text-text-secondary">
              <span className="flex items-center space-x-1">
                <DollarSign className="w-3 h-3" />
                <span>{formatCurrency(job.reward)}</span>
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{job.distance ? formatDistance(job.distance) : 'Unknown'}</span>
              </span>
            </div>
          </div>
          {isAccepted && (
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="job-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getUrgencyColor(job.urgency)}`} />
          <div>
            <h3 className="text-lg font-semibold text-fg">{job.title}</h3>
            <p className="text-sm text-text-secondary">{job.category}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-accent">{formatCurrency(job.reward)}</div>
          <div className="text-xs text-text-secondary">{timeAgo(job.createdAt)}</div>
        </div>
      </div>

      <p className="text-text-secondary mb-4 line-clamp-2">{job.description}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <span className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(job.estimatedDuration)}</span>
          </span>
          <span className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{job.distance ? formatDistance(job.distance) : 'Unknown'}</span>
          </span>
          <span className="flex items-center space-x-1">
            <User className="w-4 h-4" />
            <span>1 needed</span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-text-secondary">
          <p>{job.location.address}</p>
          <p>Expires: {new Date(job.expiresAt).toLocaleTimeString()}</p>
        </div>
        
        <div className="flex space-x-2">
          {!isAccepted && !isCompleted && (
            <>
              <button 
                className="btn-secondary text-sm px-4 py-2"
                onClick={() => onViewDetails?.(job.jobId)}
              >
                Details
              </button>
              <button 
                className="btn-primary text-sm px-4 py-2"
                onClick={() => onAccept?.(job.jobId)}
              >
                Accept Job
              </button>
            </>
          )}
          {isAccepted && (
            <div className="flex items-center space-x-2 text-green-500">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Accepted</span>
            </div>
          )}
          {isCompleted && (
            <div className="flex items-center space-x-2 text-blue-500">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
