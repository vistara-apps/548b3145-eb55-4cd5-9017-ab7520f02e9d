'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { JobListItem } from './components/JobListItem';
import { NotificationCard } from './components/NotificationCard';
import { LocationPermissionPrompt } from './components/LocationPermissionPrompt';
import { PrimaryButton } from './components/PrimaryButton';
import { mockJobs, mockNotifications } from '@/lib/mockData';
import { Job, NotificationData, User } from '@/lib/types';
import { calculateDistance } from '@/lib/utils';
import { MapPin, Bell, Filter, Zap } from 'lucide-react';

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [locationPermission, setLocationPermission] = useState<'pending' | 'granted' | 'denied'>('pending');
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize app
    const initializeApp = async () => {
      setLoading(true);
      
      // Load mock data
      setJobs(mockJobs);
      setNotifications(mockNotifications);
      
      // Check if location permission was previously granted
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            handleLocationGranted(position);
          },
          () => {
            setLocationPermission('pending');
            setLoading(false);
          }
        );
      } else {
        setLocationPermission('denied');
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  const handleLocationGranted = (position: GeolocationPosition) => {
    const userLocation = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      address: 'Current Location'
    };

    // Update user with location
    const newUser: User = {
      userId: 'currentUser',
      location: userLocation,
      notificationPreferences: {
        radius: 5, // 5 miles
        minPay: 15,
        categories: ['Delivery', 'Pet Care', 'Shopping', 'Moving'],
        pushEnabled: true
      }
    };

    setUser(newUser);
    setLocationPermission('granted');

    // Calculate distances for jobs
    const jobsWithDistance = mockJobs.map(job => ({
      ...job,
      distance: calculateDistance(
        userLocation.lat,
        userLocation.lng,
        job.location.lat,
        job.location.lng
      )
    })).sort((a, b) => (a.distance || 0) - (b.distance || 0));

    setJobs(jobsWithDistance);
    setLoading(false);
  };

  const handleLocationDenied = () => {
    setLocationPermission('denied');
    setLoading(false);
  };

  const handleAcceptJob = (jobId: string) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.jobId === jobId
          ? { ...job, status: 'accepted' as const, acceptedByUserId: 'currentUser' }
          : job
      )
    );

    // Add notification
    const job = jobs.find(j => j.jobId === jobId);
    if (job) {
      const newNotification: NotificationData = {
        id: Date.now().toString(),
        type: 'jobAccepted',
        job: { ...job, status: 'accepted' },
        timestamp: new Date(),
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);
    }
  };

  const handleViewJobDetails = (jobId: string) => {
    // In a real app, this would navigate to a job details page
    console.log('View job details:', jobId);
  };

  const handleDismissNotification = (notificationId: string) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const handleNotificationAction = (jobId: string) => {
    handleViewJobDetails(jobId);
    setShowNotifications(false);
  };

  if (loading) {
    return (
      <AppShell variant="minimal">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-xl font-semibold text-fg mb-2">Loading QuickGig</h2>
            <p className="text-text-secondary">Finding jobs near you...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  if (locationPermission === 'pending') {
    return (
      <AppShell variant="minimal">
        <div className="flex items-center justify-center min-h-screen py-8">
          <LocationPermissionPrompt
            onPermissionGranted={handleLocationGranted}
            onPermissionDenied={handleLocationDenied}
          />
        </div>
      </AppShell>
    );
  }

  const availableJobs = jobs.filter(job => job.status === 'open');
  const acceptedJobs = jobs.filter(job => job.status === 'accepted' && job.acceptedByUserId === 'currentUser');
  const unreadNotifications = notifications.filter(n => !n.read);

  return (
    <AppShell>
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-fg mb-4">
          Real-Time Micro-Job Notifications
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Your hyperlocal micro-job notification board. Get instant alerts for nearby gigs and never miss an earning opportunity.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-accent">{availableJobs.length}</div>
          <div className="text-sm text-text-secondary">Available Jobs</div>
        </div>
        <div className="glass-card p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-500">{acceptedJobs.length}</div>
          <div className="text-sm text-text-secondary">Your Active Jobs</div>
        </div>
        <div className="glass-card p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-500">{unreadNotifications.length}</div>
          <div className="text-sm text-text-secondary">New Notifications</div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-fg">Jobs Near You</h2>
          {locationPermission === 'granted' && (
            <span className="flex items-center space-x-1 text-sm text-green-500">
              <MapPin className="w-4 h-4" />
              <span>Location enabled</span>
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative btn-secondary flex items-center space-x-2"
          >
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Notifications</span>
            {unreadNotifications.length > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadNotifications.length}
              </span>
            )}
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="mb-6">
          <div className="glass-card p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-fg mb-4">Recent Notifications</h3>
            {notifications.length === 0 ? (
              <p className="text-text-secondary text-center py-4">No notifications yet</p>
            ) : (
              <div className="space-y-3">
                {notifications.slice(0, 5).map(notification => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onDismiss={handleDismissNotification}
                    onAction={handleNotificationAction}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Job Listings */}
      <div className="space-y-4">
        {availableJobs.length === 0 ? (
          <div className="glass-card p-8 rounded-lg text-center">
            <MapPin className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-fg mb-2">No jobs available right now</h3>
            <p className="text-text-secondary mb-4">
              {locationPermission === 'denied' 
                ? 'Enable location access to see nearby jobs'
                : 'New jobs will appear here as they become available'
              }
            </p>
            {locationPermission === 'denied' && (
              <PrimaryButton onClick={() => setLocationPermission('pending')}>
                Enable Location
              </PrimaryButton>
            )}
          </div>
        ) : (
          availableJobs.map(job => (
            <JobListItem
              key={job.jobId}
              job={job}
              onAccept={handleAcceptJob}
              onViewDetails={handleViewJobDetails}
            />
          ))
        )}
      </div>

      {/* Accepted Jobs Section */}
      {acceptedJobs.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-fg mb-4">Your Active Jobs</h2>
          <div className="space-y-4">
            {acceptedJobs.map(job => (
              <JobListItem
                key={job.jobId}
                job={job}
                onViewDetails={handleViewJobDetails}
              />
            ))}
          </div>
        </div>
      )}

      {/* Bottom Spacing for Mobile Navigation */}
      <div className="h-20 md:h-0" />
    </AppShell>
  );
}
