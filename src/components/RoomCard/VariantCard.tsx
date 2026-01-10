import { useState } from "react";
import type { RoomVariant } from "../../types/room";
import { MediaCarousel } from "../MediaCarousel/MediaCarousel";
import type { MediaItem } from "../MediaCarousel/MediaCarousel";
import { RiDiscountPercentFill } from "react-icons/ri";
import { GiCoffeeCup } from "react-icons/gi";
import { IoBed, IoPerson } from "react-icons/io5";

type Props = {
  variant: RoomVariant;
  media: MediaItem[];
  onSelect?: (v: RoomVariant) => void;
};

// helper to dig out display props
const getProp = (props: RoomVariant["display_properties"], name: string) =>
  props.find((p) => p.name === name)?.value || "";

export function VariantCard({ variant, media, onSelect }: Props) {
  const { total_price, display_properties, cancellation_timeline } = variant;
  const [tooltip, setTooltip] = useState(false);

  const discount = total_price.promo_list?.[0]?.discount
    ? Math.round(total_price.promo_list[0].discount * 100)
    : null;

  const cancellationText = cancellation_timeline.free_cancellation === 1
    ? `Free cancellation ${cancellation_timeline.free_cancellation_description || ""}`
    : "Non-refundable";

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <MediaCarousel items={media} />

      <div className="flex items-start flex-col gap-3 p-4">
        {/* room details */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
          <GiCoffeeCup className="text-gray-400" size={20} />
          <span>{getProp(display_properties, "meals_included")}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
          <IoBed className="text-gray-400" size={20} />
          <span>{getProp(display_properties, "bed_type")}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <IoPerson className="text-gray-400" size={20} />
          <span>{getProp(display_properties, "adult_occupancy")}</span>
        </div>

        {/* pricing */}
        <div className="flex flex-col items-start gap-2">
          <p className="text-xs text-gray-500">Price for 1 night</p>
          <p className="text-xs text-gray-400">Includes taxes & fees</p>

          <div className="flex items-center gap-2">
            {discount && (
              <span className="text-gray-400 line-through text-sm">
                {total_price.currency}{total_price.total_price_rounded.toLocaleString()}
              </span>
            )}
            <span className="text-lg text-black font-semibold">
              {total_price.currency}{total_price.discounted_price_rounded.toLocaleString()}
            </span>
            {discount && (
              <div className="flex items-center gap-1 rounded-full bg-[#2E4A9E] px-2 py-1 text-sm font-semibold text-white">
                <RiDiscountPercentFill className="text-white" size={20} />
                <span>{discount}% off</span>
              </div>
            )}
          </div>

          {/* cancellation tooltip */}
          <div
            className="relative"
            onMouseEnter={() => setTooltip(true)}
            onMouseLeave={() => setTooltip(false)}
          >
            <p className="text-green-600 text-xs font-bold cursor-pointer">
              Cancellation policy &gt;
            </p>
            {tooltip && (
              <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-800 text-white text-xs rounded shadow-lg whitespace-nowrap z-10">
                {cancellationText}
                <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800" />
              </div>
            )}
          </div>
          <span className="text-black text-s">Select rooms to add special request</span>
        </div>

        <button
          onClick={() => onSelect?.(variant)}
          className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Select
        </button>
      </div>
    </div>
  );
}
