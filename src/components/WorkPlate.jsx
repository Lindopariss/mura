export default function WorkPlate({ title = "Intombi I" }) {
  return (
    <svg
      className="plate"
      viewBox="0 0 700 1000"
      role="img"
      aria-label={`${title}. Study plate. The photograph of the work is not yet on file.`}
    >
      <rect width="700" height="1000" fill="#16191c" />
      <rect x="48" y="48" width="604" height="904" fill="#1c2227" />
      <circle cx="250" cy="390" r="210" fill="#4d6478" />
      <circle cx="250" cy="390" r="148" fill="#1c2227" />
      <rect x="372" y="150" width="196" height="700" fill="#2c353c" />
      <rect x="414" y="210" width="112" height="420" fill="#14171a" />
      <path d="M90 730 H610" stroke="#dfe3e6" strokeWidth="1.25" />
      <path d="M90 748 H430" stroke="#8d969d" strokeWidth="1" />
      <rect x="96" y="132" width="54" height="54" fill="#f6f5f2" />
      <rect x="108" y="144" width="30" height="30" fill="#4d6478" />
      <circle cx="548" cy="800" r="62" fill="none" stroke="#8d969d" strokeWidth="1.25" />
      <path d="M90 210 V620" stroke="#8d969d" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}
