import { useState } from "react";
import { CompactLaunch } from "./Countdown.jsx";
import { house } from "../config/house.js";

const messages = {
  invalid: "Enter an email address.",
  unconfigured: `The list is not open yet. Please write to ${house.email}.`,
  unavailable: `The address could not be recorded. Please write to ${house.email}.`,
  rejected: `The address could not be recorded. Please write to ${house.email}.`,
  recorded:
    "Your invitation request has been recorded. We will write ahead of the opening on 25 December 2026.",
  already:
    "This address is already recorded. We will write ahead of the opening on 25 December 2026.",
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
        <div className="hero-invite-head">
          <p className="hero-invite-label">Private invitation list</p>
          <CompactLaunch />
        </div>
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
          Leave an email address to be notified when the collection opens on 25 December 2026.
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
        {notice ? (
          <p className="form-notice" role="status">
            {notice}
          </p>
        ) : null}
      </form>
    </section>
  );
}
