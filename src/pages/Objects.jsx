import { useEffect } from "react";

const objects = [
  {
    title: "Heavyweight tee · 300 gsm",
    lines: [
      "Combed organic cotton · Boxy architectural cut",
      "Obsidian / Gallery Bone · Numbered artist backplate edition",
      "€95 / R1,795",
      "Made to order",
    ],
    subject: "mura — Heavyweight tee enquiry",
  },
  {
    title: "Heavyweight hoodie · 480 gsm",
    lines: [
      "Brushed heavyweight French terry · Double-lined hood",
      "Obsidian / Ash · Archival pigment artist edition",
      "€210 / R3,970",
      "Made to order",
    ],
    subject: "mura — Heavyweight hoodie enquiry",
  },
  {
    title: "Structured bucket hat",
    lines: [
      "Heavyweight brushed cotton twill · Tonal embroidered mura seal",
      "Matte Obsidian / Oyster · Interior artist edition lining",
      "€85 / R1,605",
      "Made to order",
    ],
    subject: "mura — Structured bucket hat enquiry",
  },
  {
    title: "Gallery tote · 450 gsm",
    lines: [
      "Heavyweight unbleached-free organic canvas · Reinforced architectural gusset",
      "Gallery Bone / Obsidian · Numbered artist edition print",
      "€75 / R1,420",
      "Made to order",
    ],
    subject: "mura — Gallery tote enquiry",
  },
];

export default function Objects() {
  useEffect(() => {
    document.title = "Objects — mura";
  }, []);

  return (
    <section className="monograph-page objects-page">
      <header className="monograph-head">
        <p className="movement-index">Objects</p>
        <h1>Wearable editions</h1>
        <p>Numbered wearable editions and design objects in heavyweight natural textiles, with licensed works by mura represented artists.</p>
        <p>Each edition is made to order and accompanied by a printed archival edition card.</p>
      </header>
      <div className="object-grid">
        {objects.map((object) => (
          <article key={object.title} className="object-plate">
            <h2>{object.title}</h2>
            {object.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="tax-note">Prices exclude local import VAT, taxes, and customs duties</p>
            <a
              className="quiet-enquire"
              href={`mailto:enquiries@mura.gallery?subject=${encodeURIComponent(object.subject)}`}
            >
              Enquire
            </a>
          </article>
        ))}
      </div>
      <p className="object-note">
        Collectors may enquire to request a numbered wearable edition from any represented artist on the mura
        roster (<a href="mailto:enquiries@mura.gallery">enquiries@mura.gallery</a>). All wearable editions are
        produced strictly under written artist licence.
      </p>
    </section>
  );
}
