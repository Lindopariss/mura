import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
import RoomView from "../components/RoomView.jsx";
import { dimensionLabel, formatPrice, getWork } from "../config/catalogue.js";
import { DISPATCH, house } from "../config/house.js";
import { acquireUrl } from "../config/store.js";
import { useTemplate } from "../useTemplate.js";

export default function Work() {
  const { id } = useParams();
  const { to } = useTemplate();
  const work = getWork(id);
  const [frameId, setFrameId] = useState(work?.frames[0]?.id ?? "");
  const [room, setRoom] = useState(false);

  useEffect(() => {
    document.title = work ? `${work.title} — MURA` : "Work — MURA";
  }, [work]);

  if (!work) {
    return (
      <section className="page">
        <h1>This work is not in the collection.</h1>
        <p className="inline-link">
          <Link to={to("/collection")}>View the collection</Link>
        </p>
      </section>
    );
  }

  const frame = work.frames.find((item) => item.id === frameId) ?? work.frames[0];
  const enquire = `mailto:${house.email}?subject=${encodeURIComponent(work.title)}`;

  return (
    <article className="work">
      <figure>
        <Artwork work={work} />
      </figure>
      <div className="work-copy">
        <p className="eyebrow">
          <Link to={to("/collection")}>Collection</Link>
          <span aria-hidden="true"> · </span>
          Lot {work.lot}
        </p>
        <h1>{work.title}</h1>
        {work.pending ? <p className="pending-note">{work.pendingNote}</p> : null}
        {work.medium ? (
          <p className="lede">
            {work.medium}
            {dimensionLabel(work) ? `. ${dimensionLabel(work)}.` : "."} {work.statement}
          </p>
        ) : null}
        {work.certificate ? (
          <p className="spec-line">{work.certificate}.</p>
        ) : null}
        {work.frames.length ? <p>{DISPATCH}</p> : null}
        {work.frames.length ? (
          <>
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
            <p className="price-note">Euros are listed first, then rand.</p>
            <div className="actions">
              <a className="button" href={acquireUrl(work.handle, frame.variantId)} rel="noreferrer">
                Acquire
              </a>
              <button type="button" className="button button-quiet" onClick={() => setRoom(true)}>
                View in room
              </button>
              <a className="button button-quiet" href={enquire}>
                Enquire
              </a>
            </div>
          </>
        ) : (
          <div className="actions">
            <a className="button" href={enquire}>
              Enquire
            </a>
          </div>
        )}
      </div>
      {room && frame ? <RoomView work={work} frame={frame} onClose={() => setRoom(false)} /> : null}
    </article>
  );
}
