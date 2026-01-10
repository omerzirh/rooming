import { create } from "zustand";
import type { Room, HotelImage, HotelVideo } from "../types/room";

type RoomState = {
  rooms: Room[];
  hotelImages: HotelImage[];
  hotelVideos: HotelVideo[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
  expandedRoomId: string | null;

  setRooms: (rooms: Room[]) => void;
  setHotelMedia: (images: HotelImage[], videos: HotelVideo[]) => void;
  appendRooms: (rooms: Room[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setHasMore: (hasMore: boolean) => void;
  nextPage: () => void;
  toggleExpanded: (roomId: string) => void;
};

export const useRoomStore = create<RoomState>((set) => ({
  rooms: [],
  hotelImages: [],
  hotelVideos: [],
  loading: false,
  error: null,
  hasMore: true,
  page: 0,
  expandedRoomId: null,

  setRooms: (rooms) => set({ rooms }),
  setHotelMedia: (hotelImages, hotelVideos) => set({ hotelImages, hotelVideos }),
  appendRooms: (rooms) => set((s) => ({ rooms: [...s.rooms, ...rooms] })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setHasMore: (hasMore) => set({ hasMore }),
  nextPage: () => set((s) => ({ page: s.page + 1 })),
  toggleExpanded: (roomId) => set((s) => ({
    expandedRoomId: s.expandedRoomId === roomId ? null : roomId,
  })),
}));
