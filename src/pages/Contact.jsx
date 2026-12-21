import { useEffect } from "react";
import { DISPATCH, house } from "../config/house.js";

export default function Contact() {
  useEffect(() => {
    document.title = "Enquire — MURA";
  }, []);

  return (
    <section className="monograph-page">
      <header className="monograph-head">
        <p className="movement-index">Enquire</p>
        <h1>Correspondence</h1>
        <p>
          Enquiries regarding Intombi I, private viewings, and the collection are received at the address below.
        </p>
      </header>
      <div className="acquire-band">
        <div>
          <h2>Office</h2>
          <address>
            {house.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <div>
          <h2>Email</h2>
          <p>
            <a href={`mailto:${house.email}`}>{house.email}</a>
          </p>
          <p>{DISPATCH}</p>
          <p className="plate-actions">
            <a href="/#invitation">Request an invitation</a>
          </p>
        </div>
      </div>
    </section>
  );
}
