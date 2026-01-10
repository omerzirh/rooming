
export type ImageSet = {
  square: string;
  portrait: string;
  landscape: string;
  thumbnail: string;
  fullscreen: string;
  transcoded: string;
};

export type HotelImage = {
  twoX: ImageSet;
  threeX: ImageSet;
};

export type HotelVideo = {
  video_id: string;
  video_url: { med: string };
  video_caption: string;
  image: { twoX: ImageSet; threeX: ImageSet };
};

export type DisplayProperty = {
  name: string;
  display_name: string;
  icon_name: string;
  value: string;
};

export type RoomImage = {
  id: string;
  key: string;
  count: number;
  image_urls: string[];
  display_name: string;
};

export type RoomVariant = {
  variant_id: string;
  name: string;
  display_properties: DisplayProperty[];
  total_price: {
    total_price: number;
    discounted_price: number;
    total_price_rounded: number;
    discounted_price_rounded: number;
    currency: string;
    promo_list?: { discount: number; offer_title: string }[];
  };
  cancellation_timeline: {
    free_cancellation: number;
    free_cancellation_description: string | null;
  };
};

export type Room = {
  name: string;
  room_type_code: string;
  variants_count: number;
  variants: RoomVariant[];
  properties: {
    video_url?: { med: string };
    bed_type?: string;
    room_images?: RoomImage[];
  };
};

export type RoomsBySerialNo = {
  serial_no: number;
  rooms: Room[];
};

export type HotelData = {
  hotel_details: {
    name: string;
    images: HotelImage[];
    new_videos: HotelVideo[];
  };
  rooms_by_serial_no: RoomsBySerialNo[];
};
