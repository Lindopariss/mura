import { useState } from "react";
import { house } from "../config/house.js";

const messages = {
  invalid: "Enter an email address.",
  unconfigured: `The list is not open yet. Please write to ${house.email}.`,
  unavailable: `The address could not be recorded. Please write to ${house.email}.`,
  rejected: `The address could not be recorded. Please write to ${house.email}.`,
  limited: `The list has received several requests. Please wait, or write to ${house.email}.`,
  recorded: "Your invitation request has been recorded. We will write ahead of the inaugural private viewing.",
  already: "This address is already recorded. We will write ahead of the inaugural private viewing.",
};

export default function Invitation({ embedded = false, variant = "page" }) {
  const film = variant === "film";
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setNotice("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await response.json().catch(() => ({}));
      if (response.ok && body.ok) {
        setNotice(
          film
            ? body.already
              ? "This address is already recorded for the inaugural private viewing."
              : "Your address has been recorded for the inaugural private viewing."
            : body.already
              ? messages.already
              : messages.recorded,
        );
        setEmail("");
      } else if (response.status === 404 || response.status === 503 || body.error === "unconfigured") {
        setNotice(messages.unconfigured);
      } else if (response.status === 429 || body.error === "limited") {
        setNotice(messages.limited);
      } else {
        setNotice(messages[body.error] || messages.unavailable);
      }
    } catch {
      setNotice(messages.unavailable);
    } finally {
      setPending(false);
    }
  }

  if (film) {
    return (
      <form className="hero-invite-card" onSubmit={onSubmit} noValidate>
        <p className="hero-invite-label">Inaugural release · Private viewing</p>
        <p className="hero-invite-copy">Addresses are received for the private viewing.</p>
        <div className="hero-invite-row">
          <label className="sr-only" htmlFor="hero-invite-email">
            Email address
          </label>
          <input
            id="hero-invite-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Email address"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" disabled={pending}>
            {pending ? "Sending" : "Request an invitation"}
          </button>
        </div>
        <p className="invite-consent">
          By requesting an invitation, you agree to receive mura private viewing and release correspondence
          (including via our Shopify collector registry once active). You may withdraw consent at any time.
        </p>
        {notice ? (
          <p className="hero-invite-note" role="status">
            {notice}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <section className={embedded ? "invitation is-embedded" : "invitation"} id="invitation">
      <div>
        <p className="eyebrow">Correspondence</p>
        <h2>Request an invitation</h2>
        <p className="lede">
          Leave an email address to be written to ahead of the inaugural private viewing.
        </p>
      </div>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor="invitation-email">Email address</label>
        <div className="invitation-row">
          <input
            id="invitation-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />
          <button className="button" type="submit" disabled={pending}>
            {pending ? "Sending" : "Request an invitation"}
          </button>
        </div>
        <p className="invite-consent">
          By requesting an invitation, you agree to receive mura private viewing and release correspondence
          (including via our Shopify collector registry once active). You may withdraw consent at any time.
        </p>
        {notice ? (
          <p className="form-notice" role="status">
            {notice}
          </p>
        ) : null}
      </form>
    </section>
  );
}
