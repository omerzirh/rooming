import { useState, useRef, useEffect } from "react";
import { MediaSkeleton } from "../Skeleton/Skeleton";

export type MediaItem = {
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  caption?: string;
};

type Props = {
  items: MediaItem[];
  height?: string;
};

export function MediaCarousel({ items, height = "h-80" }: Props) {
  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(new Set([0]));
  const [errors, setErrors] = useState<Set<number>>(new Set());
  const videoRef = useRef<HTMLVideoElement>(null);

  const current = items[idx];

  // autoplay video when switching to it
  useEffect(() => {
    if (current?.type === "video" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [idx, current?.type]);

  const next = () => {
    videoRef.current?.pause();
    const i = (idx + 1) % items.length;
    setIdx(i);
    setLoaded((s) => new Set(s).add(i));
  };

  const prev = () => {
    videoRef.current?.pause();
    const i = (idx - 1 + items.length) % items.length;
    setIdx(i);
    setLoaded((s) => new Set(s).add(i));
  };

  if (!items.length) return null;

  return (
    <div className="relative">
      <div className={`w-full ${height} overflow-hidden rounded-t-lg bg-gray-100`}>
        {current.type === "video" ? (
          <video
            ref={videoRef}
            src={current.src}
            poster={current.thumbnail}
            muted
            loop
            playsInline
            className={`w-full ${height} object-cover`}
          />
        ) : (
          <>
            {!loaded.has(idx) && !errors.has(idx) && <MediaSkeleton className={height} />}
            {errors.has(idx) && (
              <div className={`w-full ${height} flex items-center justify-center text-gray-400`}>
                couldn't load image
              </div>
            )}
            <img
              src={current.src}
              alt={current.caption || ""}
              loading="lazy"
              onLoad={() => setLoaded((s) => new Set(s).add(idx))}
              onError={() => setErrors((s) => new Set(s).add(idx))}
              className={`w-full ${height} object-cover ${loaded.has(idx) && !errors.has(idx) ? "" : "hidden"}`}
            />
          </>
        )}
      </div>

      {items.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-white"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-white"
          >
            ›
          </button>

          {/* dots */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => { videoRef.current?.pause(); setIdx(i); setLoaded((s) => new Set(s).add(i)); }}
                className={`w-2 h-2 rounded-full ${i === idx ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
