import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import DirectionSwitcher from "./DirectionSwitcher.jsx";
import { house, LAUNCH_LABEL, LAUNCH_STAMP } from "../config/house.js";
import { useTemplate } from "../useTemplate.js";

export default function Layout() {
  const { template, to } = useTemplate();
  const isHome = useLocation().pathname === "/";

  useEffect(() => {
    document.documentElement.dataset.template = template;
  }, [template]);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      {!isHome && template === "3" ? (
        <nav className="corner-nav" aria-label="Primary">
          <Link to={to("/")}>MURA</Link>
          <span>Sandton</span>
          <span>{LAUNCH_STAMP}</span>
          <a href="#invitation">Invitation</a>
        </nav>
      ) : null}
      {!isHome && template !== "3" ? (
        <header className="site-header">
          <Link className="wordmark" to={to("/")}>
            MURA
          </Link>
          <nav aria-label="Primary">
            <Link to={to("/collection")}>View the collection</Link>
            <Link to={to("/contact")}>Enquire</Link>
            <a href="#invitation">Request an invitation</a>
          </nav>
        </header>
      ) : null}
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div>
          <p className="wordmark">MURA</p>
          <p>Framed prints, made to order.</p>
          <p>Opens {LAUNCH_LABEL}.</p>
        </div>
        <address>
          {house.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <div className="footer-contact">
          <a href={`mailto:${house.email}`}>{house.email}</a>
        </div>
      </footer>
      <DirectionSwitcher />
    </>
  );
}
