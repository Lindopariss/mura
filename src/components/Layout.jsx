import { Link, Outlet } from "react-router-dom";
import { house, LAUNCH_LABEL } from "../config/house.js";

export default function Layout() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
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
          <a href={`tel:${house.phoneTel}`}>{house.phoneDisplay}</a>
        </div>
      </footer>
    </>
  );
}
