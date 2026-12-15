import { useEffect, useRef } from "react";
import WorkPlate from "./WorkPlate.jsx";

export default function RoomView({ work, frame, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="room-overlay" role="presentation" onClick={onClose}>
      <div
        className="room-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="room-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="room-bar">
          <div>
            <p className="eyebrow">View in room</p>
            <h2 id="room-title">
              {work.title}, {work.widthCm} × {work.heightCm} cm
            </h2>
          </div>
          <button type="button" className="text-button" ref={closeRef} onClick={onClose}>
            Close
          </button>
        </header>
        <div className="room-stage">
          <div className="room-wall" aria-hidden="false">
            <div className="room-door" />
            <figure className={`room-art frame frame-${frame.id}`}>
              <div className="mat">
                <WorkPlate title={work.title} />
              </div>
            </figure>
            <div className="room-console" />
          </div>
          <div className="room-floor" />
        </div>
        <p className="room-note">
          The print measures {work.widthCm} × {work.heightCm} cm. It is shown on a wall 400 cm wide and 260 cm
          high. The door is 200 cm high. The console is 160 cm wide. Frame: {frame.label}. The plate is a study;
          the photograph of the work is not yet on file.
        </p>
      </div>
    </div>
  );
}
