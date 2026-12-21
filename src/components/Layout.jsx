import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { house } from "../config/house.js";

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
            mura
          </Link>
          <nav aria-label="Primary">
            <Link to="/#story">The House</Link>
            <Link to="/#acquire">Acquire</Link>
            <Link to="/directory">Directory</Link>
            <Link to="/objects">Objects</Link>
            <Link to="/representation">Representation</Link>
            <Link to="/imprint">Imprint</Link>
          </nav>
        </header>
      ) : null}
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div>
          <p className="wordmark">mura</p>
          <p>Contemporary art house</p>
        </div>
        <address>
          {house.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <div className="footer-contact">
          <a href={`mailto:${house.email}`}>{house.email}</a>
          <Link to="/#story">The House</Link>
          <Link to="/#acquire">Acquire</Link>
          <Link to="/directory">Directory</Link>
          <Link to="/objects">Objects</Link>
          <Link to="/representation">Representation</Link>
          <Link to="/imprint">Imprint</Link>
        </div>
        <p className="film-credit">
          Gallery footage: Venkatappa Art Gallery, Bengaluru (2026) 02 and 03 by Gpkp, Wikimedia Commons, CC BY-SA 4.0.
        </p>
      </footer>
    </>
  );
}
