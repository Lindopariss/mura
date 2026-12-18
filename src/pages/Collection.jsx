import { useEffect } from "react";
import { Link } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
import { dimensionLabel, formatPrice, works } from "../config/catalogue.js";
import { useTemplate } from "../useTemplate.js";

export default function Collection() {
  const { to } = useTemplate();

  useEffect(() => {
    document.title = "Collection — MURA";
  }, []);

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Collection</p>
        <h1>View the collection</h1>
        <p className="lede">Two works are on view. Intombi I is offered. uGogo I remains a preview plate.</p>
      </header>
      <ul className="catalogue">
        {works.map((work) => (
          <li key={work.id}>
            <Link to={to(work.image ? `/works/${work.id}` : "/collection")} className="catalogue-card">
              {work.image ? <Artwork work={work} /> : null}
              <span className="catalogue-meta">
                <span className="lot">Lot {work.lot}</span>
                <strong>{work.title}</strong>
                {work.medium ? (
                  <span>
                    {work.medium}
                    {dimensionLabel(work) ? `. ${dimensionLabel(work)}` : ""}
                  </span>
                ) : null}
                {work.pending ? <span>{work.pendingNote}</span> : null}
                {work.frames.length ? (
                  <span>{work.frames.map((frame) => `${frame.label} ${formatPrice(frame)}`).join(" · ")}</span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
