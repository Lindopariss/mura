import { useMemo, useState } from "react";
import { directory, directoryFilters } from "../data/directory.ts";

function firstSentence(note) {
  const match = note.match(/^[^.!?]+[.!?]/);
  return match ? match[0] : note;
}

export default function Directory() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => {
    if (filter === "All") return directory;
    if (filter === "Heritage") return directory.filter((artist) => artist.category === "Heritage");
    return directory.filter((artist) => artist.city === filter);
  }, [filter]);

  return (
    <div className="directory">
      <h2>Directory</h2>
      <p className="directory-note">
        Artwork plates are published upon artist authorisation. Explore each artist’s current work via their official links below.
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
            <h3>{artist.name}</h3>
            <p className="directory-medium">
              {artist.city} · {artist.medium}
            </p>
            <p>{firstSentence(artist.note)}</p>
            <p className="directory-links">
              {artist.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  Visit page ↗
                </a>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
