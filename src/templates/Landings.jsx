import { useState } from "react";
import { Link } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
import Countdown from "../components/Countdown.jsx";
import Invitation from "../components/Invitation.jsx";
import RoomView from "../components/RoomView.jsx";
import { dimensionLabel, formatPrice, works } from "../config/catalogue.js";
import { house, LAUNCH_LABEL } from "../config/house.js";
import { acquireUrl } from "../config/store.js";
import { useTemplate } from "../useTemplate.js";

const intombi = works[0];
const ugogo = works[1];

function FrameChoice({ frameId, setFrameId, name }) {
  return (
    <fieldset className="frames">
      <legend>Frame</legend>
      {intombi.frames.map((option) => (
        <label key={option.id} className={option.id === frameId ? "is-selected" : undefined}>
          <input
            type="radio"
            name={name}
            value={option.id}
            checked={option.id === frameId}
            onChange={() => setFrameId(option.id)}
          />
          <span>{option.label}</span>
          <strong>{formatPrice(option)}</strong>
        </label>
      ))}
    </fieldset>
  );
}

export function ObsidianLanding() {
  const { to } = useTemplate();
  const [frameId, setFrameId] = useState(intombi.frames[0].id);
  const frame = intombi.frames.find((item) => item.id === frameId);
  const [room, setRoom] = useState(false);

  return (
    <>
      <section className="obs-hero">
        <Artwork work={intombi} className="obs-hero-image" />
        <div className="obs-hero-shade" aria-hidden="true" />
        <div className="obs-hero-copy">
          <p className="eyebrow">Opening {LAUNCH_LABEL}</p>
          <h1>{intombi.title}</h1>
          <p className="spec-line">
            {intombi.medium}. {dimensionLabel(intombi)}.
          </p>
          <Countdown />
          <Invitation embedded />
        </div>
      </section>
      <section className="obs-show">
        <header className="obs-show-head">
          <p className="eyebrow">Exhibition</p>
          <h2>View the collection</h2>
        </header>
        <article className="obs-lot">
          <Artwork work={intombi} />
          <div>
            <p className="lot">Lot {intombi.lot}</p>
            <h2>{intombi.title}</h2>
            <p>
              {intombi.medium}. {dimensionLabel(intombi)}.
            </p>
            <p>{intombi.certificate}.</p>
            <FrameChoice frameId={frameId} setFrameId={setFrameId} name="obs-frame" />
            <div className="actions">
              <a className="button" href={acquireUrl(intombi.handle, frame.variantId)} rel="noreferrer">
                Acquire
              </a>
              <button type="button" className="button button-quiet" onClick={() => setRoom(true)}>
                View in room
              </button>
              <a className="button button-quiet" href={`mailto:${house.email}?subject=Intombi%20I`}>
                Enquire
              </a>
            </div>
          </div>
        </article>
        <article className="obs-lot">
          <Artwork work={ugogo} />
          <div>
            <p className="lot">Lot {ugogo.lot}</p>
            <h2>{ugogo.title}</h2>
            <p className="pending-note">{ugogo.pendingNote}</p>
            <p className="inline-link">
              <Link to={to(`/works/${ugogo.id}`)}>Enquire</Link>
            </p>
          </div>
        </article>
      </section>
      {room ? <RoomView work={intombi} frame={frame} onClose={() => setRoom(false)} /> : null}
    </>
  );
}

export function SwissLanding() {
  const { to } = useTemplate();
  const [frameId, setFrameId] = useState(intombi.frames[0].id);
  const frame = intombi.frames.find((item) => item.id === frameId);

  return (
    <div className="swiss">
      <section className="swiss-split">
        <figure>
          <Artwork work={intombi} />
        </figure>
        <div className="swiss-catalogue">
          <p className="lot">Lot {intombi.lot}</p>
          <h1>{intombi.title}</h1>
          <dl className="facts">
            <div>
              <dt>Medium</dt>
              <dd>{intombi.medium}</dd>
            </div>
            <div>
              <dt>Dimensions</dt>
              <dd>{dimensionLabel(intombi)}</dd>
            </div>
            <div>
              <dt>Edition</dt>
              <dd>Made to order</dd>
            </div>
            <div>
              <dt>Certificate</dt>
              <dd>Printed card</dd>
            </div>
          </dl>
          <FrameChoice frameId={frameId} setFrameId={setFrameId} name="swiss-frame" />
          <div className="actions">
            <a className="button" href={acquireUrl(intombi.handle, frame.variantId)} rel="noreferrer">
              Acquire
            </a>
            <Link className="button button-quiet" to={to("/collection")}>
              View the collection
            </Link>
          </div>
        </div>
      </section>
      <section className="swiss-split swiss-invert">
        <figure>
          <Artwork work={ugogo} />
        </figure>
        <div className="swiss-catalogue swiss-dark">
          <p className="lot">Lot {ugogo.lot}</p>
          <h2>{ugogo.title}</h2>
          <p>{ugogo.pendingNote}</p>
          <p className="inline-link">
            <a href={`mailto:${house.email}?subject=${encodeURIComponent(ugogo.title)}`}>Enquire</a>
          </p>
        </div>
      </section>
      <section className="swiss-invite">
        <Countdown />
        <Invitation />
      </section>
    </div>
  );
}

export function MonolithLanding() {
  return (
    <div className="monolith">
      <section className="mono-plate">
        <Artwork work={intombi} />
        <div className="mono-caption">
          <p>Lot {intombi.lot}</p>
          <h1>{intombi.title}</h1>
          <p>
            {intombi.medium}. {dimensionLabel(intombi)}.
          </p>
          <p>
            Aluminium {formatPrice(intombi.frames[0])}
            <span aria-hidden="true"> · </span>
            Wood {formatPrice(intombi.frames[1])}
          </p>
          <p>
            <a href={acquireUrl(intombi.handle, intombi.frames[0].variantId)} rel="noreferrer">
              Acquire
            </a>
          </p>
        </div>
      </section>
      <section className="mono-plate">
        <Artwork work={ugogo} />
        <div className="mono-caption">
          <p>Lot {ugogo.lot}</p>
          <h2>{ugogo.title}</h2>
          <p>{ugogo.pendingNote}</p>
        </div>
      </section>
      <section className="mono-close" id="invitation-block">
        <Countdown />
        <Invitation />
      </section>
    </div>
  );
}
