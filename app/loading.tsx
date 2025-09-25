export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <div className="w-8 h-8 bg-accent rounded-full animate-ping"></div>
        </div>
        <h2 className="text-xl font-semibold text-fg mb-2">Loading QuickGig</h2>
        <p className="text-text-secondary">Please wait...</p>
      </div>
    </div>
  );
}
