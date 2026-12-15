import { useEffect } from "react";
import { Link } from "react-router-dom";
import WorkPlate from "../components/WorkPlate.jsx";
import { formatPrice, works } from "../config/catalogue.js";

export default function Collection() {
  useEffect(() => {
    document.title = "Collection — MURA";
  }, []);

  return (
    <section className="page">
      <header className="page-head">
        <p className="eyebrow">Collection</p>
        <h1>View the collection</h1>
        <p className="lede">Intombi I is the work currently offered. Further works are not yet announced.</p>
      </header>
      <ul className="catalogue">
        {works.map((work) => (
          <li key={work.id}>
            <Link to={`/works/${work.id}`} className="catalogue-card">
              <span className={`frame frame-${work.frames[0].id}`}>
                <span className="mat">
                  <WorkPlate title={work.title} />
                </span>
              </span>
              <span className="catalogue-meta">
                <strong>{work.title}</strong>
                <span>
                  {work.widthCm} × {work.heightCm} cm
                </span>
                <span>
                  {work.frames.map((frame) => `${frame.label} ${formatPrice(frame)}`).join(" · ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
