import { useEffect } from "react";
import { house } from "../config/house.js";

const enquiry =
  "mailto:enquiries@mura.gallery?subject=MURA%20%E2%80%94%20Artist%20Representation%20Enquiry";

export default function Representation() {
  useEffect(() => {
    document.title = "Representation — MURA";
  }, []);

  return (
    <section className="monograph-page representation-page">
      <header className="monograph-head">
        <p className="movement-index">Representation</p>
        <h1>Artist representation</h1>
        <p>
          MURA represents original works and numbered limited archival editions by emerging and independent
          South African contemporary artists and muralists, and places them with private collectors in Europe
          and South Africa.
        </p>
      </header>
      <dl className="customs-ledger">
        <div>
          <dt>What MURA represents</dt>
          <dd>
            Original works and numbered limited archival editions. The inaugural roster is open to artists
            whose work can be held to the same standard of documentation and presentation.
          </dd>
        </div>
        <div>
          <dt>How a work is presented</dt>
          <dd>
            Museum-grade daylight documentation, archival framing, and a printed archival certificate card.
            Collector prices are stated in euros, then South African rand. A 15-minute live daylight private
            viewing may be arranged. Works are crated in Johannesburg and dispatched, insured, to the European
            Union, the United Kingdom, and Switzerland.
          </dd>
        </div>
        <div>
          <dt>Ownership and autonomy</dt>
          <dd>
            Artists retain full copyright and ownership of their work. Every representation is governed by a
            written MURA Artist Representation Agreement and an agreed work schedule.
          </dd>
        </div>
        <div>
          <dt>Studio submission</dt>
          <dd>
            Write to <a href={`mailto:${house.email}`}>{house.email}</a>, or to {house.address.join(", ")},
            Johannesburg. Please share three to five daylight images of available works, with dimensions,
            medium, and a brief studio note.
          </dd>
        </div>
      </dl>
      <p className="plate-actions representation-action">
        <a href={enquiry}>Submit a studio portfolio</a>
      </p>
    </section>
  );
}
