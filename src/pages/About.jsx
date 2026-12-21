import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function About() {
  useEffect(() => {
    document.title = "About — mura";
  }, []);

  return (
    <section className="monograph-page about-page">
      <header className="monograph-head">
        <p className="movement-index">About</p>
        <h1>The House</h1>
        <p>
          mura is a curated digital platform and contemporary art brand that transforms South African street art
          into collectible cultural products and experiences.
        </p>
        <p>
          The platform works directly with street artists, muralists and emerging contemporary artists to preserve
          their work digitally and create new revenue streams through limited-edition prints, digital collectibles,
          publications, exhibitions and carefully curated design objects.
        </p>
        <p>
          South Africa has one of the world’s richest street art cultures, yet much of it disappears over time,
          while many artists struggle to build sustainable careers. Traditional galleries can be inaccessible, and
          there are few platforms dedicated to documenting and commercialising this important cultural movement.
        </p>
        <p>
          mura bridges this gap by combining thoughtful curation, storytelling and digital commerce. Every
          collection celebrates African creativity while ensuring artists retain ownership of their work and earn
          income through transparent revenue sharing. Our long-term vision is for mura to become Africa’s leading
          platform for collectible contemporary street art, connecting local artists with collectors around the
          world.
        </p>
        <p className="house-sign">mura · Johannesburg</p>
      </header>
      <p className="about-links">
        <Link to="/representation">Representation</Link>
        <Link to="/directory">Directory</Link>
        <Link to="/imprint">Imprint</Link>
      </p>
    </section>
  );
}
