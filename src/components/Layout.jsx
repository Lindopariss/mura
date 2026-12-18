import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { house, LAUNCH_LABEL } from "../config/house.js";

export default function Layout() {
  const isHome = useLocation().pathname === "/";

  useEffect(() => {
    document.documentElement.dataset.template = "2";
  }, []);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      {!isHome ? (
        <header className="site-header">
          <Link className="wordmark" to="/">
            MURA
          </Link>
          <nav aria-label="Primary">
            <Link to="/collection">View the collection</Link>
            <Link to="/contact">Enquire</Link>
            <a href="/#invitation">Request an invitation</a>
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
        <p className="film-credit">
          Gallery footage: Venkatappa Art Gallery, Bengaluru (2026) 02 and 03 by Gpkp, Wikimedia Commons, CC BY-SA 4.0.
        </p>
      </footer>
    </>
  );
}
