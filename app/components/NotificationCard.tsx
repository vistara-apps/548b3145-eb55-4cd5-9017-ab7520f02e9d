'use client';

import { NotificationData } from '@/lib/types';
import { formatCurrency, timeAgo } from '@/lib/utils';
import { Bell, CheckCircle, X, AlertCircle } from 'lucide-react';

interface NotificationCardProps {
  notification: NotificationData;
  variant?: 'newJob' | 'jobAccepted';
  onDismiss?: (id: string) => void;
  onAction?: (jobId: string) => void;
}

export function NotificationCard({ 
  notification, 
  variant, 
  onDismiss, 
  onAction 
}: NotificationCardProps) {
  const { job, type, timestamp, read } = notification;
  
  const getIcon = () => {
    switch (type) {
      case 'newJob':
        return <Bell className="w-5 h-5 text-accent" />;
      case 'jobAccepted':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'jobCompleted':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'jobCancelled':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Bell className="w-5 h-5 text-accent" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'newJob':
        return 'New Job Available';
      case 'jobAccepted':
        return 'Job Accepted';
      case 'jobCompleted':
        return 'Job Completed';
      case 'jobCancelled':
        return 'Job Cancelled';
      default:
        return 'Notification';
    }
  };

  const getMessage = () => {
    switch (type) {
      case 'newJob':
        return `${job.title} - ${formatCurrency(job.reward)} nearby`;
      case 'jobAccepted':
        return `Your job "${job.title}" has been accepted`;
      case 'jobCompleted':
        return `Job "${job.title}" completed successfully`;
      case 'jobCancelled':
        return `Job "${job.title}" has been cancelled`;
      default:
        return job.description;
    }
  };

  return (
    <div className={`notification-card ${!read ? 'border-accent' : 'border-gray-600'}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-fg">{getTitle()}</h4>
              <p className="text-sm text-text-secondary mt-1">{getMessage()}</p>
              <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                <span>{timeAgo(timestamp)}</span>
                <span>{job.location.address}</span>
              </div>
            </div>
            
            {onDismiss && (
              <button
                onClick={() => onDismiss(notification.id)}
                className="flex-shrink-0 text-text-secondary hover:text-fg transition-colors duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          
          {type === 'newJob' && onAction && (
            <div className="flex space-x-2 mt-3">
              <button
                onClick={() => onAction(job.jobId)}
                className="btn-primary text-xs px-3 py-1"
              >
                View Job
              </button>
              <button
                onClick={() => onDismiss?.(notification.id)}
                className="btn-secondary text-xs px-3 py-1"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
