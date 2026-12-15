import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import RoomView from "../components/RoomView.jsx";
import WorkPlate from "../components/WorkPlate.jsx";
import { formatPrice, getWork, mediumLabel, yearLabel } from "../config/catalogue.js";
import { house } from "../config/house.js";
import { acquireUrl } from "../config/store.js";

export default function Work() {
  const { id } = useParams();
  const work = getWork(id);
  const [frameId, setFrameId] = useState(work?.frames[0].id ?? "");
  const [params, setParams] = useSearchParams();
  const roomOpen = params.get("view") === "room";

  useEffect(() => {
    document.title = work ? `${work.title} — MURA` : "Work — MURA";
  }, [work]);

  if (!work) {
    return (
      <section className="page">
        <h1>This work is not in the collection.</h1>
        <p className="inline-link">
          <Link to="/collection">View the collection</Link>
        </p>
      </section>
    );
  }

  const frame = work.frames.find((item) => item.id === frameId) ?? work.frames[0];
  const enquire = `mailto:${house.email}?subject=${encodeURIComponent(work.title)}`;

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
    <article className="work">
      <figure className={`hero-plate frame frame-${frame.id}`}>
        <div className="mat">
          <WorkPlate title={work.title} />
        </div>
        <figcaption>
          Study plate. The photograph of the work is not yet on file. Scale of the edition: {work.widthCm} ×{" "}
          {work.heightCm} cm.
        </figcaption>
      </figure>
      <div className="work-copy">
        <p className="eyebrow">
          <Link to="/collection">Collection</Link>
        </p>
        <h1>{work.title}</h1>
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
            <dt>Edition</dt>
            <dd>Made to order</dd>
          </div>
          <div>
            <dt>Certificate</dt>
            <dd>Printed certificate card</dd>
          </div>
        </dl>
        <fieldset className="frames">
          <legend>Frame</legend>
          {work.frames.map((option) => (
            <label key={option.id} className={option.id === frame.id ? "is-selected" : undefined}>
              <input
                type="radio"
                name="work-frame"
                value={option.id}
                checked={option.id === frame.id}
                onChange={() => setFrameId(option.id)}
              />
              <span>{option.label}</span>
              <strong>{formatPrice(option)}</strong>
            </label>
          ))}
        </fieldset>
        <p className="price-note">Proposed prices, pending approval. Euros are listed first, then rand.</p>
        <div className="actions">
          <a className="button" href={acquireUrl(work.handle, frame.variantId)} rel="noreferrer">
            Acquire
          </a>
          <button type="button" className="button button-quiet" onClick={openRoom}>
            View in room
          </button>
          <a className="button button-quiet" href={enquire}>
            Enquire
          </a>
        </div>
      </div>
      {roomOpen ? <RoomView work={work} frame={frame} onClose={closeRoom} /> : null}
    </article>
  );
}
