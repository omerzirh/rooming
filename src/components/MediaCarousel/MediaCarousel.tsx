import { useState, useRef, useEffect, useCallback } from "react";
import { MediaSkeleton } from "../Skeleton/Skeleton";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";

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
  const [userInteracted, setUserInteracted] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Track visibility for lazy loading videos
  const { ref: containerRef, isVisible } = useIntersectionObserver({ 
    threshold: 0.3,
    rootMargin: "100px" // Start loading slightly before visible
  });

  const current = items[idx];
  
  const shouldLoadVideo = current?.type === "video" && (userInteracted || isVisible);

  const handleInteraction = useCallback(() => {
    if (!userInteracted) {
      setUserInteracted(true);
    }
  }, [userInteracted]);

  useEffect(() => {
    if (shouldLoadVideo && current?.type === "video") {
      setVideoLoading(true);
    }
  }, [shouldLoadVideo, current?.type, idx]);

  useEffect(() => {
    if (current?.type === "video" && videoRef.current && shouldLoadVideo) {
      videoRef.current.play().catch(() => {});
    }
  }, [idx, current?.type, shouldLoadVideo]);

  useEffect(() => {
    if (!isVisible && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isVisible]);

  const next = () => {
    videoRef.current?.pause();
    const i = (idx + 1) % items.length;
    setIdx(i);
    setLoaded((s) => new Set(s).add(i));
    handleInteraction();
  };

  const prev = () => {
    videoRef.current?.pause();
    const i = (idx - 1 + items.length) % items.length;
    setIdx(i);
    setLoaded((s) => new Set(s).add(i));
    handleInteraction();
  };

  if (!items.length) return null;

  return (
    <div 
      ref={containerRef} 
      className="relative"
      onMouseEnter={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <div className={`w-full ${height} overflow-hidden rounded-t-lg bg-gray-100`}>
        {current.type === "video" ? (
          shouldLoadVideo ? (
            <div className="relative">
              {videoLoading && (
                <div className={`absolute inset-0 flex items-center justify-center bg-gray-100 ${height}`}>
                  <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
                </div>
              )}
              <video
                ref={videoRef}
                src={current.src}
                poster={current.thumbnail}
                muted
                loop
                playsInline
                preload="metadata"
                onCanPlay={() => setVideoLoading(false)}
                onLoadedData={() => setVideoLoading(false)}
                className={`w-full ${height} object-cover ${videoLoading ? "opacity-0" : "opacity-100"}`}
              />
            </div>
          ) : (
            current.thumbnail ? (
              <img 
                src={current.thumbnail} 
                alt="" 
                className={`w-full ${height} object-cover`}
              />
            ) : (
              <MediaSkeleton className={height} />
            )
          )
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
                onClick={() => { videoRef.current?.pause(); setIdx(i); setLoaded((s) => new Set(s).add(i)); handleInteraction(); }}
                className={`w-2 h-2 rounded-full ${i === idx ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
