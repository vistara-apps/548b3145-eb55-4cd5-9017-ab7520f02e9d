import { Job, NotificationData } from './types';

export const mockJobs: Job[] = [
  {
    jobId: '1',
    title: 'Deliver Coffee to Office Building',
    description: 'Pick up 5 coffee orders from Starbucks and deliver to WeWork downtown. Building has easy access and parking.',
    reward: 25,
    estimatedDuration: 30,
    location: {
      lat: 37.7749,
      lng: -122.4194,
      address: '123 Market St, San Francisco, CA'
    },
    status: 'open',
    posterId: 'user123',
    createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    category: 'Delivery',
    urgency: 'high',
    distance: 0.3
  },
  {
    jobId: '2',
    title: 'Dog Walking - Golden Retriever',
    description: 'Walk friendly golden retriever for 30 minutes in nearby park. Dog is well-trained and loves people.',
    reward: 20,
    estimatedDuration: 45,
    location: {
      lat: 37.7849,
      lng: -122.4094,
      address: '456 Pine St, San Francisco, CA'
    },
    status: 'open',
    posterId: 'user456',
    createdAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
    category: 'Pet Care',
    urgency: 'medium',
    distance: 0.7
  },
  {
    jobId: '3',
    title: 'Quick Grocery Run',
    description: 'Pick up 10 items from Whole Foods. List provided. Prefer someone with car for easier transport.',
    reward: 30,
    estimatedDuration: 60,
    location: {
      lat: 37.7649,
      lng: -122.4294,
      address: '789 Mission St, San Francisco, CA'
    },
    status: 'accepted',
    posterId: 'user789',
    acceptedByUserId: 'currentUser',
    createdAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    expiresAt: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
    category: 'Shopping',
    urgency: 'low',
    distance: 1.2
  },
  {
    jobId: '4',
    title: 'Move Furniture - Studio Apartment',
    description: 'Help move a few pieces of furniture from truck to 2nd floor apartment. Should take about 1 hour with 2 people.',
    reward: 50,
    estimatedDuration: 90,
    location: {
      lat: 37.7549,
      lng: -122.4394,
      address: '321 Valencia St, San Francisco, CA'
    },
    status: 'open',
    posterId: 'user321',
    createdAt: new Date(Date.now() - 20 * 60 * 1000), // 20 minutes ago
    expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
    category: 'Moving',
    urgency: 'medium',
    distance: 2.1
  }
];

export const mockNotifications: NotificationData[] = [
  {
    id: '1',
    type: 'newJob',
    job: mockJobs[0],
    timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    read: false
  },
  {
    id: '2',
    type: 'jobAccepted',
    job: mockJobs[2],
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    read: true
  }
];
