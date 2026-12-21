import { useEffect } from "react";
import { house } from "../config/house.js";

export default function Imprint() {
  useEffect(() => {
    document.title = "Imprint & Privacy — mura";
  }, []);

  return (
    <section className="monograph-page imprint-page">
      <header className="monograph-head">
        <p className="movement-index">Imprint & Privacy</p>
        <h1>Imprint</h1>
      </header>
      <dl className="customs-ledger">
        <div>
          <dt>House</dt>
          <dd>mura</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>155 West Street, Sandton, Johannesburg, South Africa</dd>
        </div>
        <div>
          <dt>Correspondence</dt>
          <dd>
            <a href={`mailto:${house.email}`}>{house.email}</a>
          </dd>
        </div>
      </dl>
      <div className="imprint-copy">
        <h2>Privacy</h2>
        <p>Invitation addresses are kept only to write about viewings and the release. Data is not sold.</p>
        <p>
          Access or erasure: <a href={`mailto:${house.email}`}>{house.email}</a>.
        </p>
        <h2>Documentation</h2>
        <p>Each acquired work includes a printed archival certificate card.</p>
      </div>
    </section>
  );
}
