import { TEMPLATES } from "../template.js";
import { useTemplate } from "../useTemplate.js";

export default function DirectionSwitcher() {
  const { template, setTemplate } = useTemplate();

  return (
    <nav className="direction" aria-label="Direction">
      {TEMPLATES.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === template ? "is-current" : undefined}
          aria-current={item.id === template ? "true" : undefined}
          onClick={() => setTemplate(item.id)}
        >
          {item.mark} · {item.name}
        </button>
      ))}
    </nav>
  );
}
