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
      <section className="monograph-page">
        <h1>This work is not in the collection.</h1>
        <p className="plate-actions">
          <Link to={to("/collection")}>View the collection</Link>
        </p>
      </section>
    );
  }

  const frame = work.frames.find((item) => item.id === frameId) ?? work.frames[0];
  const enquire = `mailto:${house.email}?subject=${encodeURIComponent(work.title)}`;

  if (work.pending || !work.image) {
    return (
      <section className="monograph-page">
        <p className="movement-index">
          <Link to={to("/collection")}>Collection</Link>
        </p>
        <h1>{work.title}</h1>
        <p>This entry is held for private viewing. The plate will be named with the work.</p>
        <p className="plate-actions">
          <a href={enquire}>Enquire</a>
        </p>
      </section>
    );
  }

  return (
    <article className="monograph-page work-monograph">
      <p className="movement-index">
        <Link to={to("/collection")}>Collection</Link>
        <span aria-hidden="true"> · </span>
        Specimen Plate 01
      </p>
      <div className="plate-spread">
        <figure className="plate-hang">
          <Artwork work={work} />
          <figcaption>
            {work.title}. {work.medium}. {dimensionLabel(work)}.
          </figcaption>
        </figure>
        <div className="plate-ledger">
          <h1>{work.title}</h1>
          <p>{work.statement}</p>
          <dl>
            <div>
              <dt>Medium</dt>
              <dd>{work.medium}</dd>
            </div>
            <div>
              <dt>Dimensions</dt>
              <dd>{dimensionLabel(work)}</dd>
            </div>
            <div>
              <dt>Framed Aluminium</dt>
              <dd>{formatPrice(work.frames[0])}</dd>
            </div>
            <div>
              <dt>Framed Wood</dt>
              <dd>{formatPrice(work.frames[1])}</dd>
            </div>
            <div>
              <dt>Documentation</dt>
              <dd>Printed archival certificate card</dd>
            </div>
          </dl>
          <p>{DISPATCH}</p>
          <p>
            High-resolution daylight detail plates, and the printed certificate documentation, are available
            on request during a private viewing.
          </p>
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
          <p className="tax-note">
            Prices shown exclude local import VAT, taxes, and customs duties.{" "}
            <a href="/#dispatch">Read more</a>
          </p>
          <div className="plate-actions">
            <a href={acquireUrl(work.handle, frame.variantId)} rel="noreferrer">
              Acquire
            </a>
            <button type="button" onClick={() => setRoom(true)}>
              View in the room
            </button>
            <a href={enquire}>Enquire</a>
            <a href="mailto:enquiries@mura.gallery?subject=Private%20Viewing%20Request%20—%20Intombi%20I">
              Request a private viewing
            </a>
          </div>
        </div>
      </div>
      {room && frame ? <RoomView work={work} frame={frame} onClose={() => setRoom(false)} /> : null}
    </article>
  );
}
