import { useEffect } from "react";
import { house, LAUNCH_LABEL } from "../config/house.js";

export default function Contact() {
  useEffect(() => {
    document.title = "Enquire — MURA";
  }, []);

  return (
    <section className="page contact-page">
      <header className="page-head">
        <p className="eyebrow">Enquire</p>
        <h1>Correspondence</h1>
        <p className="lede">
          Enquiries regarding Intombi I, and requests concerning the collection, are received at the address below.
          The collection opens {LAUNCH_LABEL}.
        </p>
      </header>
      <div className="contact-grid">
        <div>
          <h2>Post and telephone</h2>
          <address>
            {house.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p>
            <a href={`tel:${house.phoneTel}`}>{house.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <h2>Email</h2>
          <p>
            <a href={`mailto:${house.email}`}>{house.email}</a>
          </p>
          <p className="inline-link">
            <a href="/#invitation">Request an invitation</a>
          </p>
        </div>
      </div>
    </section>
  );
}
