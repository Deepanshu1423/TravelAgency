import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaInstagram, FaPause, FaPlay, FaSearchPlus } from "react-icons/fa";
import { clientPhotos } from "../../data/clientPhotos";
import PhotoLightbox from "../common/PhotoLightbox";
import "./ClientMemories.css";

const photoRows = [clientPhotos.slice(0, 7), clientPhotos.slice(7)];

const ClientMemories = ({ showHeading = true, showGalleryLink = true }) => {
  const sectionRef = useRef(null);
  const headingId = useId();
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoMotion] = useState(() => Object.fromEntries(
    clientPhotos.map((photo) => [photo.id, {
      "--photo-motion-duration": `${(6 + Math.random() * 4).toFixed(2)}s`,
      "--photo-motion-delay": `-${(Math.random() * 10).toFixed(2)}s`,
      "--photo-motion-direction": Math.random() < 0.5 ? "normal" : "reverse",
    }]),
  ));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="client-memories"
      aria-labelledby={showHeading ? headingId : undefined}
      aria-label={showHeading ? undefined : "Our travellers photo gallery"}
      data-paused={isPaused || !isVisible || selectedPhoto !== null}
    >
      {showHeading && <div className="client-memories__heading">
        <p className="client-memories__eyebrow">THE SAFAR FAMILY</p>
        <h2 id={headingId}>Our <span>Happy Clients</span></h2>
        <p>Happy faces, beautiful places, and memories to last a lifetime.</p>
      </div>}

      <div className="client-memories__wall">
        {photoRows.map((photos, rowIndex) => (
          <div className={`client-memories__lane client-memories__lane--${rowIndex + 1}`} key={rowIndex}>
            <div className="client-memories__track">
              {[false, true].map((isCopy) => (
                <div className="client-memories__group" key={String(isCopy)} aria-hidden={isCopy || undefined}>
                  {photos.map((photo) => (
                    <button
                      type="button"
                      key={photo.id}
                      className="client-memories__photo"
                      style={{
                        "--photo-ratio": Math.min(1.8, Math.max(0.82, photo.width / photo.height)),
                        ...photoMotion[photo.id],
                      }}
                      tabIndex={isCopy ? -1 : 0}
                      aria-label={`Open ${photo.title.toLowerCase()}`}
                      onClick={() => setSelectedPhoto(photo)}
                    >
                      <img
                        src={photo.image}
                        alt={isCopy ? "" : `Safar Junction travellers — ${photo.title.toLowerCase()}`}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="client-memories__photo-overlay" aria-hidden="true">
                        <span>Made of memories</span><FaSearchPlus />
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}

        <a
          className="client-memories__instagram"
          href="https://www.instagram.com/safarjunction_/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Safar Junction on Instagram (opens in a new tab)"
        >
          <img src="/logo/safar-logo.jpeg" alt="" width="60" height="60" />
          <span className="client-memories__instagram-name">
            <strong>Safar Junction</strong>
            <span><FaInstagram aria-hidden="true" /> @safarjunction_</span>
          </span>
          <span className="client-memories__instagram-action">View on Instagram <FaArrowRight aria-hidden="true" /></span>
        </a>
      </div>

      <div className="client-memories__footer">
        <span>Good company. Beautiful places. Your next story.</span>
        <div>
          <button
            type="button"
            className="client-memories__pause"
            aria-label={isPaused ? "Play photo animation" : "Pause photo animation"}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((current) => !current)}
          >
            {isPaused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
            {isPaused ? "Play" : "Pause"}
          </button>
          {showGalleryLink && <Link to="/gallery">Explore gallery <FaArrowRight aria-hidden="true" /></Link>}
        </div>
      </div>

      {selectedPhoto && (
        <PhotoLightbox
          photos={clientPhotos}
          initialIndex={clientPhotos.findIndex((photo) => photo.id === selectedPhoto.id)}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </section>
  );
};

export default ClientMemories;
