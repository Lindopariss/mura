import { useEffect } from "react";
import { Link } from "react-router-dom";
import Artwork from "../components/Artwork.jsx";
import { dimensionLabel, formatPrice, works } from "../config/catalogue.js";
import { useTemplate } from "../useTemplate.js";

const intombi = works[0];

export default function Collection() {
  const { to } = useTemplate();

  useEffect(() => {
    document.title = "Collection — MURA";
  }, []);

  return (
    <section className="monograph-page">
      <header className="monograph-head">
        <p className="movement-index">Collection</p>
        <h1>The inaugural index</h1>
        <p>
          One work is offered. The plates that follow are held for private viewing. No further titles are
          announced here.
        </p>
      </header>
      <article className="plate-spread">
        <figure className="plate-hang">
          <Artwork work={intombi} />
          <figcaption>Plate 01. {intombi.title}.</figcaption>
        </figure>
        <div className="plate-ledger">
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
              <dd>{formatPrice(intombi.frames[0])}</dd>
            </div>
            <div>
              <dt>Framed Wood</dt>
              <dd>{formatPrice(intombi.frames[1])}</dd>
            </div>
            <div>
              <dt>Documentation</dt>
              <dd>Printed archival certificate card</dd>
            </div>
          </dl>
          <p className="plate-actions">
            <Link to={to(`/works/${intombi.id}`)}>View the work</Link>
          </p>
        </div>
      </article>
      <ol className="index-rows">
        <li>
          <span>Plate 01</span>
          <strong>
            <Link to={to(`/works/${intombi.id}`)}>Intombi I</Link>
          </strong>
          <span>Oil on canvas · 70 × 100 cm</span>
          <span>Available by private enquiry</span>
        </li>
        <li>
          <span>Plate 02</span>
          <strong>Forthcoming — Johannesburg</strong>
          <span></span>
          <span>Private viewing</span>
        </li>
        <li>
          <span>Plate 03</span>
          <strong>Forthcoming — eThekwini</strong>
          <span></span>
          <span>Private viewing</span>
        </li>
        <li>
          <span>Monograph 01</span>
          <strong>Forthcoming</strong>
          <span></span>
          <span>Private viewing</span>
        </li>
      </ol>
    </section>
  );
}
