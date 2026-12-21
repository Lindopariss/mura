import { useEffect } from "react";
import { house } from "../config/house.js";

const enquiry =
  "mailto:enquiries@mura.gallery?subject=mura%20%E2%80%94%20Artist%20Representation%20Enquiry";

export default function Representation() {
  useEffect(() => {
    document.title = "Representation — mura";
  }, []);

  return (
    <section className="monograph-page representation-page">
      <header className="monograph-head">
        <p className="movement-index">Representation</p>
        <h1>Representation</h1>
      </header>
      <dl className="customs-ledger">
        <div>
          <dt>What the house represents</dt>
          <dd>Original works and numbered limited archival editions.</dd>
        </div>
        <div>
          <dt>How a work is presented</dt>
          <dd>Daylight documentation, archival framing, printed certificate, euros then rand.</dd>
        </div>
        <div>
          <dt>Ownership and autonomy</dt>
          <dd>Artists retain copyright and ownership, under a written agreement.</dd>
        </div>
        <div>
          <dt>Studio submission</dt>
          <dd>
            <a href={`mailto:${house.email}`}>{house.email}</a> · 155 West Street, Sandton, Johannesburg
          </dd>
        </div>
      </dl>
      <p className="plate-actions representation-action">
        <a href={enquiry}>Submit a studio portfolio</a>
      </p>
    </section>
  );
}
