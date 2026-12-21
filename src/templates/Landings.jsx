import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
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
              <a href="#exhibitions">Inaugural Index</a>
              <Link to={to("/representation")}>Representation</Link>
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
      <section className="movement movement-house" id="story">
        <p className="movement-index">I.</p>
        <div className="house-spread">
          <h2>The House</h2>
          <div className="house-prose">
            <p>
              MURA is a contemporary art house for South African street art, muralism, and emerging practice.
              Walls fade. The house keeps the work: original pieces, numbered editions, publications, and
              exhibitions, held for collectors who expect a record as careful as the painting.
            </p>
            <p>
              Artists retain ownership of their work. Rooted in Johannesburg, the house places works with
              private collectors across Europe and South Africa.
            </p>
            <blockquote className="founder-note">
              <p>
                The house began in Johannesburg, from the conviction that a work which leaves a wall should
                not leave the artist unnamed. MURA keeps that record, and places the work with collectors
                who will hold it with the same care.
              </p>
              <footer>
                <span>Lindokuhle Mkhize</span>
                <span>Founder — Johannesburg</span>
              </footer>
            </blockquote>
            <ol className="programme">
              <li><span>I</span> Original works</li>
              <li><span>II</span> Numbered limited editions</li>
              <li><span>III</span> Publications and monographs</li>
              <li><span>IV</span> Exhibitions and private viewings</li>
              <li><span>V</span> Curated design objects</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="movement movement-plate" id="collection">
        <p className="movement-index">II.</p>
        <div className="specimen-head">
          <h2>Inaugural Exhibition Preview — How a Work Lives on MURA</h2>
          <p>
            Specimen Plate 01 shows how the house frames, certifies, prices, and stages a represented South
            African work for European collectors. The plates that follow are in curation.
          </p>
        </div>
        <div className="plate-spread">
          <figure className="plate-hang">
            <Artwork work={intombi} />
            <figcaption>Specimen Plate 01. {intombi.title}. {intombi.year}.</figcaption>
          </figure>
          <div className="plate-ledger">
            <p className="movement-index">Specimen Plate 01</p>
            <h2>{intombi.title}</h2>
            <dl>
              <div>
                <dt>Medium</dt>
                <dd>{intombi.medium}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{dimensionLabel(intombi)}</dd>
              </div>
              <div>
                <dt>Framed Aluminium</dt>
                <dd>{formatPrice(aluminium)}</dd>
              </div>
              <div>
                <dt>Framed Wood</dt>
                <dd>{formatPrice(wood)}</dd>
              </div>
              <div>
                <dt>Documentation</dt>
                <dd>Printed archival certificate card</dd>
              </div>
            </dl>
            <FrameChoice frameId={frameId} setFrameId={setFrameId} name="noir-frame" />
            <p className="tax-note">
              Prices shown exclude local import VAT, taxes, and customs duties.{" "}
              <a href="#dispatch">Read more</a>
            </p>
            <div className="plate-actions">
              <a href={acquireUrl(intombi.handle, frame.variantId)} rel="noreferrer">
                Acquire
              </a>
              <Link to={to(`/works/${intombi.id}`)}>View the specimen plate</Link>
              <RoomToggle frame={frame} />
              <a href="mailto:enquiries@mura.gallery?subject=Private%20Viewing%20Request%20—%20Intombi%20I">
                Request a private viewing
              </a>
            </div>
          </div>
        </div>
        <ol className="index-rows roster-slots">
          <li>
            <span>Plate 02</span>
            <strong>Johannesburg</strong>
            <span></span>
            <span>In curation</span>
          </li>
          <li>
            <span>Plate 03</span>
            <strong>Cape Town</strong>
            <span></span>
            <span>In curation</span>
          </li>
          <li>
            <span>Plate 04</span>
            <strong>eThekwini</strong>
            <span></span>
            <span>In curation</span>
          </li>
        </ol>
      </section>
      <section className="movement movement-index" id="exhibitions">
        <p className="movement-index">III.</p>
        <h2>The Inaugural Index</h2>
        <p className="index-lead">
          MURA is building its inaugural roster. Specimen Plate 01 is on view. The remaining plates are in
          curation and are not yet named.
        </p>
        <ol className="index-rows">
          <li>
            <span>Plate 01</span>
            <strong>
              <Link to={to(`/works/${intombi.id}`)}>Intombi I</Link>
            </strong>
            <span>Oil on canvas · 70 × 100 cm</span>
            <span>Specimen plate</span>
          </li>
          <li>
            <span>Plate 02</span>
            <strong>Johannesburg</strong>
            <span></span>
            <span>In curation</span>
          </li>
          <li>
            <span>Plate 03</span>
            <strong>Cape Town</strong>
            <span></span>
            <span>In curation</span>
          </li>
          <li>
            <span>Plate 04</span>
            <strong>eThekwini</strong>
            <span></span>
            <span>In curation</span>
          </li>
        </ol>
      </section>
      <section className="movement movement-acquire" id="dispatch">
        <p className="movement-index">IV.</p>
        <div className="acquire-spread">
          <h2>Private acquisitions and international dispatch</h2>
          <dl className="customs-ledger">
            <div>
              <dt>Crating and transit</dt>
              <dd>
                Museum-grade crating is prepared in Johannesburg. Insured fine-art courier serves the European
                Union, the United Kingdom, and Switzerland, and domestic dispatch within South Africa.
              </dd>
            </div>
            <div>
              <dt>Insurance and inspection</dt>
              <dd>Full transit insurance, with a condition inspection on arrival.</dd>
            </div>
            <div>
              <dt>Import VAT and duties</dt>
              <dd>
                Collector prices exclude destination import VAT, local taxes, and customs duties, which are
                payable by the collector on arrival in the European Union, the United Kingdom, or Switzerland.
                MURA prepares the commercial invoice, the artwork tariff classification, and signed provenance
                documentation to support customs clearance. Original works of art commonly qualify for reduced
                import VAT rates in European jurisdictions.
              </dd>
            </div>
            <div>
              <dt>Documentation</dt>
              <dd>Every work is accompanied by a printed archival certificate card.</dd>
            </div>
            <div>
              <dt>Private viewing</dt>
              <dd>
                A 15-minute live daylight viewing of Intombi I — brushwork, frame corner, and scale against a
                wall — is arranged by writing to{" "}
                <a href="mailto:enquiries@mura.gallery?subject=Private%20Viewing%20Request%20—%20Intombi%20I">
                  Request a private viewing
                </a>
                , or at {house.address.join(", ")}.
              </dd>
            </div>
          </dl>
        </div>
        <Invitation />
      </section>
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

function HeroCentre() {
  const { reduced } = useContext(FilmContext);
  const [mark, setMark] = useState(true);
  const [list, setList] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const release = window.setTimeout(() => setMark(false), 3000);
    const showList = window.setTimeout(() => setList(true), 3500);
    return () => {
      window.clearTimeout(release);
      window.clearTimeout(showList);
    };
  }, [reduced]);

  const wordClass = reduced || mark ? "noir-word" : "noir-word is-released";
  const listClass = reduced || list ? "hero-invite is-visible" : "hero-invite";

  return (
    <div className={reduced ? "noir-centre is-still" : "noir-centre"}>
      <h1 className={wordClass} aria-hidden={reduced || mark ? undefined : true}>
        MURA
      </h1>
      <div className={listClass} inert={reduced || list ? undefined : ""}>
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
        View in the room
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
