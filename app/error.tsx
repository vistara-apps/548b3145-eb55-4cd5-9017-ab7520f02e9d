'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl">⚠️</span>
        </div>
        <h2 className="text-2xl font-bold text-fg mb-4">
          Something went wrong!
        </h2>
        <p className="text-text-secondary mb-6">
          We encountered an error while loading QuickGig. Please try again.
        </p>
        <button
          onClick={reset}
          className="bg-accent text-bg px-6 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-200"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
