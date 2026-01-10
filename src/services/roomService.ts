import type { Room, HotelImage, HotelVideo, HotelData } from "../types/room";
import hotelData from "../data/sample.json";

const PAGE_SIZE = 5;

const allRooms: Room[] = (hotelData as HotelData).rooms_by_serial_no.flatMap((g) => g.rooms);

export function getHotelMedia(): { images: HotelImage[]; videos: HotelVideo[] } {
  const data = hotelData as HotelData;
  return {
    images: data.hotel_details.images || [],
    videos: data.hotel_details.new_videos || [],
  };
}

// fake delay to simulate network
export async function fetchRooms(page: number): Promise<{ data: Room[]; hasMore: boolean }> {
  await new Promise((r) => setTimeout(r, 300));

  const start = page * PAGE_SIZE;
  const data = allRooms.slice(start, start + PAGE_SIZE);

  return { data, hasMore: start + PAGE_SIZE < allRooms.length };
}
