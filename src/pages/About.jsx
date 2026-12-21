import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function About() {
  useEffect(() => {
    document.title = "About — mura";
  }, []);

  return (
    <section className="monograph-page about-page">
      <header className="monograph-head">
        <p className="movement-index">About</p>
        <h1>The House</h1>
        <p>mura keeps South African street art, muralism, and emerging work for private collectors.</p>
        <p>Artists retain ownership. The house is rooted in Johannesburg.</p>
        <p className="house-sign">mura · Johannesburg</p>
      </header>
      <p className="about-links">
        <Link to="/representation">Representation</Link>
        <Link to="/directory">Directory</Link>
        <Link to="/imprint">Imprint</Link>
      </p>
    </section>
  );
}
