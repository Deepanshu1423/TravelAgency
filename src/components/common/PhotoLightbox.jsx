import { useEffect, useId, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import "./PhotoLightbox.css";

const PhotoLightbox = ({ photos, initialIndex = 0, onClose }) => {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef(null);
  const titleId = useId();
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const navigate = (direction) => {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  };

  return (
    <dialog
      ref={dialogRef}
      className="photo-lightbox"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          navigate(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <button type="button" className="photo-lightbox__close" aria-label="Close photo" onClick={onClose}>
        <FaTimes aria-hidden="true" />
      </button>
      <div className="photo-lightbox__content">
        <img src={photo.image} alt={photo.title} decoding="async" />
        <div className="photo-lightbox__footer">
          <button type="button" aria-label="Previous photo" onClick={() => navigate(-1)}>
            <FaChevronLeft aria-hidden="true" />
          </button>
          <div aria-live="polite" aria-atomic="true">
            <h2 id={titleId}>{photo.title}</h2>
            <p>{index + 1} / {photos.length} &middot; {photo.location}</p>
          </div>
          <button type="button" aria-label="Next photo" onClick={() => navigate(1)}>
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default PhotoLightbox;
