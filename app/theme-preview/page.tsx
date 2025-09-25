'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { JobListItem } from '../components/JobListItem';
import { NotificationCard } from '../components/NotificationCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { mockJobs, mockNotifications } from '@/lib/mockData';

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'default', name: 'Professional Finance', description: 'Dark navy with gold accents' },
    { id: 'celo', name: 'Celo', description: 'Black with yellow accents' },
    { id: 'solana', name: 'Solana', description: 'Dark purple with magenta accents' },
    { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
    { id: 'coinbase', name: 'Coinbase', description: 'Dark navy with Coinbase blue accents' }
  ];

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-fg mb-8">Theme Preview</h1>
        
        {/* Theme Selector */}
        <div className="glass-card p-6 rounded-lg mb-8">
          <h2 className="text-xl font-semibold text-fg mb-4">Select Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  theme === t.id
                    ? 'border-accent bg-accent bg-opacity-10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className="font-semibold text-fg">{t.name}</div>
                <div className="text-sm text-text-secondary">{t.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Component Previews */}
        <div className="space-y-8">
          {/* Buttons */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-fg mb-4">Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton>Primary Button</PrimaryButton>
              <PrimaryButton variant="destructive">Destructive Button</PrimaryButton>
              <button className="btn-secondary">Secondary Button</button>
            </div>
          </div>

          {/* Job Card */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-fg mb-4">Job Card</h3>
            <JobListItem job={mockJobs[0]} />
          </div>

          {/* Notification Card */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-fg mb-4">Notification Card</h3>
            <NotificationCard notification={mockNotifications[0]} />
          </div>

          {/* Color Palette */}
          <div className="glass-card p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-fg mb-4">Color Palette</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-bg rounded-lg mx-auto mb-2 border border-gray-600"></div>
                <div className="text-sm text-text-secondary">Background</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-surface rounded-lg mx-auto mb-2"></div>
                <div className="text-sm text-text-secondary">Surface</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-lg mx-auto mb-2"></div>
                <div className="text-sm text-text-secondary">Accent</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg mx-auto mb-2"></div>
                <div className="text-sm text-text-secondary">Primary</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
