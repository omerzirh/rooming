import { useState } from "react";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { MediaSkeleton } from "../Skeleton/Skeleton";

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export function LazyImage({ src, alt, className = "" }: Props) {
  const { ref, isVisible } = useIntersectionObserver({ rootMargin: "100px" });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!loaded && !error && <MediaSkeleton />}
      {error && (
        <div className="w-full h-80 bg-gray-100 flex items-center justify-center text-gray-400">
          couldn't load image
        </div>
      )}
      {isVisible && !error && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-80 object-cover rounded-t-lg ${loaded ? "opacity-100" : "opacity-0"}`}
          srcSet={`${src}?w=400 400w, ${src}?w=800 800w`}
          sizes="(max-width: 640px) 400px, 800px"
        />
      )}
    </div>
  );
}
