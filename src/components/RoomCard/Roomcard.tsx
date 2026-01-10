import { useMemo } from "react";
import type { Room, HotelVideo } from "../../types/room";
import type { MediaItem } from "../MediaCarousel/MediaCarousel";
import { VariantCard } from "./VariantCard";
import { useRoomStore } from "../../store/roomStore";

type Props = {
  room: Room;
  hotelVideos: HotelVideo[];
  colorClass?: string;
};

export function RoomCard({ room, hotelVideos, colorClass = "bg-orange-50" }: Props) {
  const { expandedRoomId, toggleExpanded } = useRoomStore();
  const expanded = expandedRoomId === room.room_type_code;

  const variants = expanded ? room.variants : room.variants.slice(0, 2);
  const hasMore = room.variants.length > 2;

  const media = useMemo(() => {
    const items: MediaItem[] = [];
    const videoUrl = room.properties?.video_url?.med;
    const images = room.properties?.room_images?.[0]?.image_urls || [];

    // prefer video over images
    if (videoUrl) {
      items.push({ type: "video", src: videoUrl });
      for (const v of hotelVideos) {
        items.push({
          type: "video",
          src: v.video_url.med,
          thumbnail: v.image.twoX.landscape,
          caption: v.video_caption,
        });
      }
    } else {
      for (const url of images) {
        items.push({ type: "image", src: url });
      }
    }
    return items;
  }, [room.properties?.video_url, room.properties?.room_images, hotelVideos]);

  return (
    <div className={`${colorClass} border border-gray-200 rounded-lg p-4`}>
      <h3 className="text-lg font-medium mb-4">{room.name}</h3>

      <div className="space-y-3">
        {variants.map((v, i) => (
          <VariantCard key={`${room.room_type_code}-${v.variant_id}-${i}`} variant={v} media={media} />
        ))}
      </div>

      {hasMore && (
        <button
          onClick={() => toggleExpanded(room.room_type_code)}
          className="mt-3 text-blue-600 hover:text-blue-800 text-sm"
        >
          {expanded ? "show less" : `+${room.variants.length - 2} more options`}
        </button>
      )}
    </div>
  );
}
