
import { useEffect, useState } from "react";

export default function PhotoGallery({
  images = [],
  title = "Photo Gallery",
  fit = "cover"
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const photos = images
    .map((item, index) => ({
      src: typeof item === "string" ? item : item.src,
      caption:
        typeof item === "string"
          ? `${title} — Photo ${index + 1}`
          : item.caption || `${title} — Photo ${index + 1}`
    }))
    .filter((item) => item.src);

  const count = photos.length;

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKey(event) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % count);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + count) % count
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, count]);

  if (!count) return null;

  return (
    <div className="min-w-0">

      {/* Photo mosaic */}
      <div
        className={`grid gap-2 ${
          count === 1
            ? "grid-cols-1"
            : "grid-cols-2"
        }`}
      >
        {photos.slice(0, 4).map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`
              group relative overflow-hidden
              rounded-xl border border-slate-200
              bg-slate-100
              ${count === 1 ? "aspect-video" : "aspect-[4/3]"}
            `}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              className={`
                h-full w-full
                transition-transform duration-300
                group-hover:scale-105
                ${fit === "contain" ? "object-contain" : "object-cover"}
              `}
            />

            {index === 3 && count > 4 && (
              <div className="
                absolute inset-0 flex items-center
                justify-center bg-black/50
                text-xl font-semibold text-white
              ">
                +{count - 4}
              </div>
            )}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setActiveIndex(0)}
        className="
          mt-3 text-sm font-medium
          text-blue-700 hover:underline
        "
      >
        View Gallery ({count} Photos) ↗
      </button>

      {/* Fullscreen image viewer */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="
            fixed inset-0 z-[100]
            flex flex-col bg-slate-950
            text-white
          "
        >
          <div className="
            flex items-center justify-between
            gap-4 border-b border-white/10 p-4
          ">
            <span className="text-sm">
              {title}
            </span>

            <span className="text-sm">
              {activeIndex + 1} / {count}
            </span>

            <button
              type="button"
              autoFocus
              aria-label="Close gallery"
              onClick={() => setActiveIndex(null)}
              className="px-3 text-3xl"
            >
              ×
            </button>
          </div>

          <div className="
            flex min-h-0 flex-1
            items-center justify-center gap-2 p-3
          ">
            {count > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + count) % count
                  )
                }
                className="p-2 text-3xl"
              >
                ‹
              </button>
            )}

            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].caption}
              className="
                h-full min-w-0 max-w-full
                flex-1 object-contain
              "
            />

            {count > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex + 1) % count
                  )
                }
                className="p-2 text-3xl"
              >
                ›
              </button>
            )}
          </div>

          <div className="p-3 text-center text-sm">
            {photos[activeIndex].caption}
          </div>

          <div className="
            flex justify-center gap-2
            overflow-x-auto p-4
          ">
            {photos.map((photo, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`
                  h-14 w-14 shrink-0
                  overflow-hidden rounded-md border-2
                  ${
                    index === activeIndex
                      ? "border-blue-400"
                      : "border-transparent opacity-60"
                  }
                `}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
