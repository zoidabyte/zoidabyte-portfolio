import type { ProjectMedia } from "../types/project";

type MediaGalleryProps = {
  media: ProjectMedia[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function MediaGallery({
  media,
  activeIndex,
  onSelect,
  onPrevious,
  onNext
}: MediaGalleryProps) {
  const activeMedia = media[activeIndex];
  const poster = media.find((item) => item.kind !== "video")?.src;

  return (
    <aside className="modal-media" aria-label="Project media gallery">
      <div className="main-image">
        {activeMedia ? (
          activeMedia.kind === "video" ? (
            <video
              key={activeMedia.src}
              src={activeMedia.src}
              controls
              playsInline
              preload="metadata"
              poster={poster}
              aria-label={activeMedia.alt}
            />
          ) : (
            <img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.alt}
              decoding="async"
            />
          )
        ) : (
          <div className="abstract-art modal-empty">
            <span>—</span>
            <b>PROJECT RECORD</b>
            <i>NO PROJECT MEDIA ATTACHED</i>
          </div>
        )}

        <span className="image-label">
          {activeMedia?.label ?? "PROJECT RECORD"}
        </span>

        {media.length > 1 && (
          <>
            <button
              className="image-prev"
              type="button"
              onClick={onPrevious}
              aria-label="Previous image"
            >
              ←
            </button>
            <button
              className="image-next"
              type="button"
              onClick={onNext}
              aria-label="Next image"
            >
              →
            </button>
          </>
        )}
      </div>

      {media.length > 0 && (
        <div className="thumbs" aria-label="Choose project media">
          {media.map((item, index) => (
            <button
              className={index === activeIndex ? "selected" : ""}
              key={item.src}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Show ${item.label}`}
              aria-pressed={index === activeIndex}
            >
              {item.kind === "video" ? (
                <span className="video-thumb" aria-hidden="true">
                  ▶
                </span>
              ) : (
                <img src={item.src} alt="" loading="lazy" />
              )}
              <span className="thumb-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="media-caption">
        <span>MEDIA INDEX</span>
        <span>{String(media.length).padStart(2, "0")} ITEMS</span>
      </div>
    </aside>
  );
}
