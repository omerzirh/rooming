export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`bg-gray-200 animate-pulse rounded ${className}`} />;
}

export function MediaSkeleton({ className = "h-80" }: { className?: string }) {
  return <Skeleton className={`w-full ${className}`} />;
}

export function RoomCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <MediaSkeleton />
      <div className="mt-3 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/4" />
      </div>
    </div>
  );
}
