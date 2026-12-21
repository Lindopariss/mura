import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { directory, directoryFilters } from "../data/directory.ts";

export default function Directory() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => {
    if (filter === "All") return directory;
    if (filter === "Heritage") return directory.filter((artist) => artist.category === "Heritage");
    return directory.filter((artist) => artist.city === filter);
  }, [filter]);

  return (
    <div className="directory">
      <h2>South African Exhibition Directory</h2>
      <p className="directory-note">
        The Directory credits independent and heritage South African artists and links directly to each
        artist&apos;s own page or studio profile. Studios and artists may submit a website, Instagram, or
        Facebook page through <Link to="/representation">Representation</Link>.
      </p>
      <div className="directory-filters" role="tablist" aria-label="Directory filters">
        {directoryFilters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={filter === item ? "is-current" : undefined}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ol className="directory-plates">
        {visible.map((artist) => (
          <li key={artist.name}>
            <p className="directory-city">
              {artist.city} · {artist.category}
            </p>
            <h3>{artist.name}</h3>
            <p className="directory-medium">{artist.medium}</p>
            <p>{artist.note}</p>
            <p className="directory-links">
              {artist.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  Visit artist&apos;s page ↗
                  <span className="sr-only"> {link.label}</span>
                </a>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
