import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
import Countdown, { useLaunchClock } from "../components/Countdown.jsx";
import Invitation from "../components/Invitation.jsx";
import RoomView from "../components/RoomView.jsx";
import { dimensionLabel, formatPrice, works } from "../config/catalogue.js";
import { DISPATCH, house } from "../config/house.js";
import { filters, mission, pillars } from "../config/story.js";
import { acquireUrl } from "../config/store.js";
import { useTemplate } from "../useTemplate.js";

const intombi = works[0];
const ugogo = works[1];
const forthcoming = works[2];
const aluminium = intombi.frames[0];
const wood = intombi.frames[1];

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

function Pillars({ className = "pillars" }) {
  return (
    <ol className={className}>
      {pillars.map((pillar) => (
        <li key={pillar.n}>
          <span>{pillar.n}</span>
          <strong>{pillar.title}</strong>
          <p>{pillar.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CatalogueLanding() {
  const { to } = useTemplate();
  const [filter, setFilter] = useState("All");
  const indexed = works.filter((work) => filter === "All" || work.categories?.includes(filter));

  return (
    <div className="cat">
      <header className="cat-bar">
        <Link to={to("/")}>MURA</Link>
        <a href="#works">Works · Archive</a>
        <a href="#house">Exhibitions</a>
        <Link to={to("/contact")}>About</Link>
      </header>
      <section className="cat-hero">
        <div className="cat-hero-copy">
          <p className="kicker">Contemporary art house, Johannesburg</p>
          <p className="cat-statement">{mission[0]}</p>
          <a className="micro" href="#works">
            Selected works ↓
          </a>
        </div>
      </section>
      <section className="cat-plates" id="works">
        <article className="cat-plate">
          <Artwork work={intombi} />
          <div className="cat-meta">
            <p>{intombi.title}</p>
            <p>
              {intombi.medium} · {dimensionLabel(intombi)}
            </p>
            <p>{intombi.year}</p>
            <p>
              {formatPrice(aluminium).replace(" / ", " · ")}
            </p>
          </div>
        </article>
        <article className="cat-plate">
          <Artwork work={ugogo} />
          <div className="cat-meta">
            <p>{ugogo.title}</p>
            <p>{ugogo.pendingNote}</p>
            <p>
              <a href={`mailto:${house.email}?subject=${encodeURIComponent(ugogo.title)}`}>Enquire</a>
            </p>
          </div>
        </article>
      </section>
      <section className="cat-index" id="archive">
        <h2>Archive index</h2>
        <div className="cat-filters" role="tablist" aria-label="Archive">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? "is-current" : undefined}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <ul className="cat-rows">
          {indexed.length ? (
            indexed.map((work) => (
              <li key={work.id}>
                <span>Lot {work.lot}</span>
                <strong>{work.title}</strong>
                <span>{work.pending ? work.pendingNote : `${work.medium} · ${dimensionLabel(work)}`}</span>
              </li>
            ))
          ) : (
            <li>
              <span>—</span>
              <strong>Forthcoming</strong>
              <span>Entries in this register are not yet announced.</span>
            </li>
          )}
        </ul>
      </section>
      <section className="cat-house" id="house">
        <h2>The house and artist authorship</h2>
        {mission.slice(1).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Pillars className="pillars pillars-line" />
        <p>
          Viewing room: {house.address.join(", ")}. Correspondence:{" "}
          <a href={`mailto:${house.email}`}>{house.email}</a>.
        </p>
      </section>
      <Invitation />
    </div>
  );
}

export function NoireLanding() {
  const { to } = useTemplate();
  const [frameId, setFrameId] = useState(aluminium.id);
  const frame = intombi.frames.find((item) => item.id === frameId);

  return (
    <FilmScope>
    <div className="noir">
      <section className="noir-hero">
        <HeroFilm />
        <div className="noir-veil" aria-hidden="true" />
        <div className="noir-hero-frame">
          <header className="noir-bar">
            <nav aria-label="Primary">
              <a href="#story">The House</a>
              <a href="#collection">Collection</a>
              <a href="#exhibitions">Exhibitions</a>
              <Link to={to("/contact")}>Enquire</Link>
            </nav>
          </header>
          <HeroCentre />
          <div className="noir-filter">
            <a href="#collection">View the collection →</a>
            <HeroToggle />
          </div>
        </div>
      </section>
      <section className="noir-essay" id="story">
        <h2>The House</h2>
        {mission.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <section id="pillars">
        <h2>Five pillars</h2>
        <Pillars />
      </section>
      <section className="noir-works" id="collection">
        <article>
          <Artwork work={intombi} />
          <div>
            <p className="lot">Lot {intombi.lot}</p>
            <h2>{intombi.title}</h2>
            <p>
              {intombi.medium}. {dimensionLabel(intombi)}. {intombi.year}.
            </p>
            <p>{intombi.certificate}.</p>
            <p>{DISPATCH}</p>
            <FrameChoice frameId={frameId} setFrameId={setFrameId} name="noir-frame" />
            <div className="actions">
              <a className="button" href={acquireUrl(intombi.handle, frame.variantId)} rel="noreferrer">
                Acquire
              </a>
              <RoomToggle frame={frame} />
            </div>
          </div>
        </article>
        <article>
          <Artwork work={ugogo} />
          <div>
            <p className="lot">Lot {ugogo.lot}</p>
            <h2>{ugogo.title}</h2>
            <p>{ugogo.pendingNote}</p>
            <p>
              <a href={`mailto:${house.email}?subject=${encodeURIComponent(ugogo.title)}`}>Enquire</a>
            </p>
          </div>
        </article>
        <article className="noir-forthcoming">
          <p className="lot">Lot {forthcoming.lot}</p>
          <h2>{forthcoming.title}</h2>
          <p>{forthcoming.pendingNote}</p>
        </article>
      </section>
      <section id="exhibitions">
        <h2>Exhibitions</h2>
        <p>Private viewings at {house.address.join(", ")}. International presentations will be announced.</p>
        <Countdown />
      </section>
      <Invitation />
    </div>
    </FilmScope>
  );
}

const FilmContext = createContext(null);

function FilmScope({ children }) {
  const videoRef = useRef(null);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(query.matches);
      setPlaying(!query.matches);
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && !reduced) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [playing, reduced]);

  return (
    <FilmContext.Provider value={{ videoRef, reduced, playing, toggle: () => setPlaying((value) => !value) }}>
      {children}
    </FilmContext.Provider>
  );
}

function HeroCountdown() {
  const clock = useLaunchClock();
  const units = [
    ["Days", clock.days],
    ["Hrs", clock.hours],
    ["Min", clock.minutes],
    ["Sec", clock.seconds],
  ];

  return (
    <div className="hero-count-plate" aria-label="Inaugural release, 25 December 2026">
      <p className="hero-count-kicker">Inaugural release · 25 December 2026</p>
      <ol className="hero-count-grid">
        {units.map(([label, value]) => (
          <li key={label}>
            <span>{String(value).padStart(2, "0")}</span>
            <small>{label}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

function HeroCentre() {
  const { reduced } = useContext(FilmContext);
  const [mark, setMark] = useState(true);
  const [count, setCount] = useState(false);
  const [list, setList] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const release = window.setTimeout(() => setMark(false), 2800);
    const showCount = window.setTimeout(() => setCount(true), 3300);
    const hideCount = window.setTimeout(() => setCount(false), 6500);
    const showList = window.setTimeout(() => setList(true), 7000);
    return () => {
      window.clearTimeout(release);
      window.clearTimeout(showCount);
      window.clearTimeout(hideCount);
      window.clearTimeout(showList);
    };
  }, [reduced]);

  const wordClass = reduced || mark ? "noir-word" : "noir-word is-released";
  const countClass = reduced || count ? "hero-count is-visible" : "hero-count";
  const listClass = reduced || list ? "hero-invite is-visible" : "hero-invite";

  return (
    <div className={reduced ? "noir-centre is-still" : "noir-centre"}>
      <h1 className={wordClass} aria-hidden={reduced || mark ? undefined : true}>
        MURA
      </h1>
      <div className={countClass} inert={reduced || count ? undefined : true}>
        <HeroCountdown />
      </div>
      <div className={listClass} inert={reduced || list ? undefined : true}>
        <Invitation variant="film" />
      </div>
    </div>
  );
}

function HeroFilm() {
  const { videoRef, reduced } = useContext(FilmContext);
  return (
    <video
      ref={videoRef}
      className="noir-video"
      autoPlay={!reduced}
      loop
      muted
      playsInline
      preload="auto"
      poster="/media/mura-real-poster.jpg"
    >
      <source src="/media/mura-real-showreel.mp4" type="video/mp4" />
    </video>
  );
}

function HeroToggle() {
  const { playing, reduced, toggle } = useContext(FilmContext);
  return (
    <button type="button" className="noir-play" aria-pressed={playing && !reduced} onClick={toggle}>
      {playing && !reduced ? "Pause" : "Play"}
    </button>
  );
}

function RoomToggle({ frame }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="button button-quiet" onClick={() => setOpen(true)}>
        View in room
      </button>
      {open ? <RoomView work={intombi} frame={frame} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

export function AteliersLanding() {
  const { to } = useTemplate();
  const [frameId, setFrameId] = useState(aluminium.id);
  const frame = intombi.frames.find((item) => item.id === frameId);

  return (
    <div className="atl">
      <header className="atl-bar">
        <Link to={to("/")}>MURA</Link>
        <nav>
          <a href="#collection">Collection</a>
          <a href="#house">House</a>
          <a href="#archive">Archive</a>
        </nav>
        <Link to={to("/contact")}>Enquire</Link>
      </header>
      <section className="atl-hero">
        <p className="atl-word" aria-hidden="true">
          MURA
        </p>
        <figure>
          <Artwork work={intombi} />
          <figcaption>
            {intombi.title}. {intombi.medium}. {dimensionLabel(intombi)}.
          </figcaption>
        </figure>
        <p className="atl-cue">Inaugural edition · 2026 — scroll to enter the house</p>
      </section>
      <section className="atl-spread" id="house">
        <h2>Transforming South African street art into enduring cultural works</h2>
        {mission.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
      <section id="archive">
        <h2>The house</h2>
        <Pillars className="pillars pillars-row" />
      </section>
      <section className="atl-collection" id="collection">
        <h2>Inaugural collection</h2>
        <article>
          <Artwork work={intombi} />
          <div>
            <h3>{intombi.title}</h3>
            <p>
              {intombi.medium}. {dimensionLabel(intombi)}. {intombi.year}.
            </p>
            <p>{intombi.certificate}.</p>
            <FrameChoice frameId={frameId} setFrameId={setFrameId} name="atl-frame" />
            <div className="actions">
              <a className="button" href={acquireUrl(intombi.handle, frame.variantId)} rel="noreferrer">
                Acquire
              </a>
              <Link className="button button-quiet" to={to("/collection")}>
                View the collection
              </Link>
            </div>
          </div>
        </article>
        <article>
          <Artwork work={ugogo} />
          <div>
            <h3>{ugogo.title}</h3>
            <p>{ugogo.pendingNote}</p>
            <p>
              <a href={`mailto:${house.email}?subject=${encodeURIComponent(ugogo.title)}`}>Enquire</a>
            </p>
          </div>
        </article>
        <article>
          <h3>{forthcoming.title}</h3>
          <p>{forthcoming.pendingNote}</p>
        </article>
      </section>
      <section className="atl-auth">
        <h2>Artist authorship and provenance</h2>
        <p>
          Artists retain authorship of their work. Each acquired print is accompanied by a printed archival
          certificate card. {DISPATCH} {house.address.join(", ")}.{" "}
          <a href={`mailto:${house.email}`}>{house.email}</a>.
        </p>
      </section>
      <Invitation />
    </div>
  );
}
