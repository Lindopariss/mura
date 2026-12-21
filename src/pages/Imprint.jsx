import { useEffect } from "react";
import { house } from "../config/house.js";

export default function Imprint() {
  useEffect(() => {
    document.title = "Imprint & Privacy — MURA";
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
          <dd>MURA</dd>
        </div>
        <div>
          <dt>Principal</dt>
          <dd>Lindokuhle Mkhize, Founder</dd>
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
        <p>
          Addresses left on the private invitation list are kept so MURA can write about private viewings and
          the release of the collection. When the Shopify collector registry is active, the same address may
          also be recorded there for that correspondence. MURA does not sell collector data.
        </p>
        <p>
          A collector may ask to see, correct, or erase an address by writing to{" "}
          <a href={`mailto:${house.email}`}>{house.email}</a>.
        </p>
        <h2>Provenance and documentation</h2>
        <p>
          Each acquired work is accompanied by a printed archival certificate card. The certificate is a
          physical document of the work.
        </p>
      </div>
    </section>
  );
}
