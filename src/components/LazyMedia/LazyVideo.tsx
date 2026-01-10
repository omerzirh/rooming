import { useRef, useEffect, useState } from "react";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { MediaSkeleton } from "../Skeleton/Skeleton";

type Props = {
  src: string;
  thumbnail?: string;
  className?: string;
};

export function LazyVideo({ src, thumbnail, className = "" }: Props) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.5 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  // play/pause based on visibility
  useEffect(() => {
    if (!videoRef.current) return;
    if (isVisible) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isVisible]);

  return (
    <div ref={ref} className={`relative w-full h-80 ${className}`}>
      {!loaded && (
        thumbnail
          ? <img src={thumbnail} alt="" className="w-full h-80 object-cover" />
          : <MediaSkeleton />
      )}
      {isVisible && (
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          onLoadedData={() => setLoaded(true)}
          className={`w-full h-80 object-cover absolute inset-0 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
