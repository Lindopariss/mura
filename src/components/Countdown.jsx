import { useEffect, useState } from "react";
import { LAUNCH_ISO, LAUNCH_LABEL } from "../config/house.js";

const launchAt = new Date(LAUNCH_ISO).getTime();

function parts(now) {
  const remaining = Math.max(0, launchAt - now);
  const totalSeconds = Math.floor(remaining / 1000);
  return {
    open: remaining <= 0,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value) {
  return String(value).padStart(2, "0");
}

export function useLaunchClock() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return parts(now);
}

export function CompactLaunch() {
  const clock = useLaunchClock();
  const spoken = `${pad(clock.days)} days, ${pad(clock.hours)} hours, ${pad(clock.minutes)} minutes, ${pad(clock.seconds)} seconds`;
  return (
    <p className="hero-invite-ticker" aria-label={spoken}>
      {pad(clock.days)}D · {pad(clock.hours)}H · {pad(clock.minutes)}M · {pad(clock.seconds)}S
    </p>
  );
}

export default function Countdown() {
  const clock = useLaunchClock();

  return (
    <section className="countdown" aria-label={`Opens ${LAUNCH_LABEL}`}>
      <p className="eyebrow">Opens {LAUNCH_LABEL}</p>
      {clock.open ? (
        <p className="countdown-open">The collection is open.</p>
      ) : (
        <ol className="countdown-grid">
          <li>
            <span>{clock.days}</span>
            <small>Days</small>
          </li>
          <li>
            <span>{pad(clock.hours)}</span>
            <small>Hours</small>
          </li>
          <li>
            <span>{pad(clock.minutes)}</span>
            <small>Minutes</small>
          </li>
          <li>
            <span>{pad(clock.seconds)}</span>
            <small>Seconds</small>
          </li>
        </ol>
      )}
    </section>
  );
}
