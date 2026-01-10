import { useEffect, useCallback, useMemo, lazy, Suspense } from "react";
import { RoomCardSkeleton } from "../Skeleton/Skeleton";
import { useRoomStore } from "../../store/roomStore";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useThrottle } from "../../hooks/useThrottle";
import { fetchRooms, getHotelMedia } from "../../services/roomService";

const RoomCard = lazy(() =>
  import("../RoomCard/Roomcard").then((m) => ({ default: m.RoomCard }))
);

const COLORS = ["bg-orange-50", "bg-blue-50", "bg-green-50", "bg-purple-50"];

export function RoomList() {
  const {
    rooms, hotelVideos, loading, error, hasMore, page,
    setLoading, setError, appendRooms, setHasMore, nextPage, setHotelMedia,
  } = useRoomStore();

  const { ref: loadMoreRef, isVisible } = useIntersectionObserver({ rootMargin: "200px" });

  // load hotel media once
  useEffect(() => {
    const { images, videos } = getHotelMedia();
    setHotelMedia(images, videos);
  }, [setHotelMedia]);

  const loadRoomsInternal = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const { data, hasMore: more } = await fetchRooms(page);
      appendRooms(data);
      setHasMore(more);
      nextPage();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore, setLoading, setError, appendRooms, setHasMore, nextPage]);

  const loadRooms = useThrottle(loadRoomsInternal, 300);

  useEffect(() => {
    if (isVisible && hasMore && !loading) loadRooms();
  }, [isVisible, hasMore, loading, loadRooms]);

  useEffect(() => {
    if (rooms.length === 0) loadRoomsInternal();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const roomsWithColors = useMemo(
    () => rooms.map((room, i) => ({ room, color: COLORS[i % COLORS.length], idx: i })),
    [rooms]
  );

  if (error && rooms.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{error}</p>
        <button onClick={loadRoomsInternal} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Room Container</h2>

      <div className="space-y-4">
        <Suspense fallback={<RoomCardSkeleton />}>
          {roomsWithColors.map(({ room, color, idx }) => (
            <RoomCard key={`${room.room_type_code}-${idx}`} room={room} hotelVideos={hotelVideos} colorClass={color} />
          ))}
        </Suspense>
      </div>

      {loading && (
        <div className="space-y-4">
          {[1, 2].map((i) => <RoomCardSkeleton key={i} />)}
          <p className="text-center text-gray-500">Loading...</p>
        </div>
      )}

      {error && rooms.length > 0 && (
        <div className="text-center py-4">
          <p className="text-red-500 mb-2">{error}</p>
          <button onClick={loadRoomsInternal} className="text-blue-600 hover:underline">Try again</button>
        </div>
      )}

      {!loading && hasMore && <div ref={loadMoreRef} className="h-10" />}

      {!hasMore && rooms.length > 0 && (
        <p className="text-center text-gray-400 py-4">That's all folks</p>
      )}
    </div>
  );
}
