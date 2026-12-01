export default function PageLoader() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center px-4 py-20"
      role="status"
      aria-label="Loading page content"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#EDF6FF] border-t-[#073B78]" />
        <p className="text-sm font-medium text-[#64748B]">Loading page...</p>
      </div>
    </div>
  );
}
