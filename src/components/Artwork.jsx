export default function Artwork({ work, className = "" }) {
  return (
    <img
      className={className}
      src={work.image}
      alt={work.pending ? `${work.title}. ${work.pendingNote}` : `${work.title}, ${work.medium}, ${work.year || ""}`.trim()}
    />
  );
}
