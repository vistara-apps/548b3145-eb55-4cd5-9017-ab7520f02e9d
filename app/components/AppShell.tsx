'use client';

import { ReactNode } from 'react';
import { Bell, MapPin, Plus, User } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  if (variant === 'minimal') {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <span className="text-bg font-bold text-sm">QG</span>
              </div>
              <h1 className="text-xl font-semibold text-fg">QuickGig</h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-2 text-text-secondary hover:text-fg transition-colors duration-200">
                <MapPin className="w-4 h-4" />
                <span>Jobs Near Me</span>
              </button>
              <button className="flex items-center space-x-2 text-text-secondary hover:text-fg transition-colors duration-200">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </button>
              <button className="btn-primary flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Post Job</span>
              </button>
            </nav>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <Wallet>
                <ConnectWallet>
                  <div className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-md border border-gray-600">
                    <Avatar className="w-6 h-6" />
                    <Name className="text-sm font-medium" />
                  </div>
                </ConnectWallet>
              </Wallet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-gray-700">
        <div className="flex items-center justify-around py-3">
          <button className="flex flex-col items-center space-y-1 text-text-secondary">
            <MapPin className="w-5 h-5" />
            <span className="text-xs">Jobs</span>
          </button>
          <button className="flex flex-col items-center space-y-1 text-text-secondary">
            <Bell className="w-5 h-5" />
            <span className="text-xs">Alerts</span>
          </button>
          <button className="flex flex-col items-center space-y-1 bg-accent text-bg px-4 py-2 rounded-full">
            <Plus className="w-5 h-5" />
            <span className="text-xs font-medium">Post</span>
          </button>
          <button className="flex flex-col items-center space-y-1 text-text-secondary">
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
