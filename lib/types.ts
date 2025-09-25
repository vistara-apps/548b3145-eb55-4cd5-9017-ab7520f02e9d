export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  notificationPreferences: {
    radius: number; // in miles
    minPay: number;
    categories: string[];
    pushEnabled: boolean;
  };
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
}

export interface Job {
  jobId: string;
  title: string;
  description: string;
  reward: number; // in USD
  estimatedDuration: number; // in minutes
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: 'open' | 'accepted' | 'completed' | 'cancelled';
  posterId: string;
  acceptedByUserId?: string;
  createdAt: Date;
  expiresAt: Date;
  category: string;
  urgency: 'low' | 'medium' | 'high';
  distance?: number; // calculated distance from user
}

export interface NotificationData {
  id: string;
  type: 'newJob' | 'jobAccepted' | 'jobCompleted' | 'jobCancelled';
  job: Job;
  timestamp: Date;
  read: boolean;
}

export interface LocationPermission {
  granted: boolean;
  accuracy: 'high' | 'low' | 'denied';
}
