import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Countdown from "../components/Countdown.jsx";
import Invitation from "../components/Invitation.jsx";
import RoomView from "../components/RoomView.jsx";
import WorkPlate from "../components/WorkPlate.jsx";
import { formatPrice, mediumLabel, works, yearLabel } from "../config/catalogue.js";
import { house, LAUNCH_LABEL } from "../config/house.js";
import { acquireUrl } from "../config/store.js";

export default function Home() {
  const work = works[0];
  const [frameId, setFrameId] = useState(work.frames[0].id);
  const frame = work.frames.find((item) => item.id === frameId) ?? work.frames[0];
  const [params, setParams] = useSearchParams();
  const roomOpen = params.get("view") === "room";

  useEffect(() => {
    document.title = "MURA — Opens 25 December 2026";
  }, []);

  function openRoom() {
    const next = new URLSearchParams(params);
    next.set("view", "room");
    setParams(next);
  }

  function closeRoom() {
    const next = new URLSearchParams(params);
    next.delete("view");
    setParams(next, { replace: true });
  }

  return (
    <>
      <section className="opening">
        <div className="opening-inner">
          <p className="eyebrow">Opening {LAUNCH_LABEL}</p>
          <h1>MURA</h1>
          <p className="lede">
            The collection opens on 25 December 2026. Framed prints, made to order. Intombi I is the work on view.
          </p>
          <Countdown />
          <Invitation embedded />
        </div>
      </section>
      <section className="exhibition">
        <div className="exhibition-copy">
          <p className="eyebrow">Work on view</p>
          <h2 className="work-title">{work.title}</h2>
          <p className="lede">{work.statement}</p>
          <dl className="facts">
            <div>
              <dt>Size</dt>
              <dd>
                {work.widthCm} × {work.heightCm} cm
              </dd>
            </div>
            <div>
              <dt>Medium</dt>
              <dd className={work.medium ? undefined : "pending"}>{mediumLabel(work)}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd className={work.year ? undefined : "pending"}>{yearLabel(work)}</dd>
            </div>
            <div>
              <dt>Certificate</dt>
              <dd>Printed card</dd>
            </div>
          </dl>
          <fieldset className="frames">
            <legend>Frame</legend>
            {work.frames.map((option) => (
              <label key={option.id} className={option.id === frame.id ? "is-selected" : undefined}>
                <input
                  type="radio"
                  name="home-frame"
                  value={option.id}
                  checked={option.id === frame.id}
                  onChange={() => setFrameId(option.id)}
                />
                <span>{option.label}</span>
                <strong>{formatPrice(option)}</strong>
              </label>
            ))}
          </fieldset>
          <p className="price-note">Euros are listed first, then rand.</p>
          <div className="actions">
            <a className="button" href={acquireUrl(work.handle, frame.variantId)} rel="noreferrer">
              Acquire
            </a>
            <button type="button" className="button button-quiet" onClick={openRoom}>
              View in room
            </button>
            <a className="button button-quiet" href={`mailto:${house.email}?subject=${encodeURIComponent(work.title)}`}>
              Enquire
            </a>
          </div>
          <p className="inline-link">
            <Link to={`/works/${work.id}`}>Catalogue entry</Link>
            <span aria-hidden="true"> · </span>
            <Link to="/collection">View the collection</Link>
          </p>
        </div>
        <figure className={`exhibition-plate frame frame-${frame.id}`}>
          <div className="spotlight">
            <div className="mat">
              <WorkPlate title={work.title} />
            </div>
          </div>
          <figcaption>
            {work.title}. Study plate, {work.widthCm} × {work.heightCm} cm, {frame.label.toLowerCase()} frame. The
            photograph of the work is not yet on file.
          </figcaption>
        </figure>
      </section>
      <section className="house-note">
        <p className="eyebrow">The house</p>
        <p>
          MURA prepares South African street art as framed, made-to-order prints. Each print is produced to order
          and accompanied by a printed certificate card. The collection opens on 25 December 2026. Intombi I is
          offered at {work.widthCm} × {work.heightCm} cm, in an aluminium frame or a wood frame.
        </p>
      </section>
      {roomOpen ? <RoomView work={work} frame={frame} onClose={closeRoom} /> : null}
    </>
  );
}
