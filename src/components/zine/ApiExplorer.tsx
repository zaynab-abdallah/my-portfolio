import { useEffect, useState } from "react";
import type { ApiEndpoint } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ApiExplorerProps {
  /** Repository name, used as the path prefix in the example command. */
  name: string;
  endpoints: ApiEndpoint[];
  notes: Record<string, string>;
}

/** Real routes of a project's API: pick one and a terminal types out what it does. */
const ApiExplorer = ({ name, endpoints, notes }: ApiExplorerProps) => {
  const reduced = usePrefersReducedMotion();
  const [selected, setSelected] = useState(0);
  const [typed, setTyped] = useState(0);

  const endpoint = endpoints[selected];
  const command = endpoint ? `curl -X ${endpoint.method} /${name}${endpoint.path}` : "";
  const note = endpoint ? notes[`${endpoint.method} ${endpoint.path}`] ?? "" : "";
  const length = command.length + note.length;
  const shown = reduced ? length : typed;

  useEffect(() => {
    if (reduced || typed >= length) return;
    const timer = window.setTimeout(() => setTyped((t) => t + 1), typed < command.length ? 18 : 14);
    return () => window.clearTimeout(timer);
  }, [reduced, typed, length, command.length]);

  if (!endpoint) return null;

  return (
    <div className="zn-api-split">
      <ul className="zn-eps" aria-label="API endpoints">
        {endpoints.map((e, i) => (
          <li key={`${e.method} ${e.path}`}>
            <button
              type="button"
              className="zn-ep"
              aria-pressed={i === selected}
              onClick={() => {
                setSelected(i);
                setTyped(0);
              }}
            >
              <span className="zn-method" data-method={e.method}>
                {e.method}
              </span>
              <span>{e.path}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="zn-window zn-term">
        <div className="zn-window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{name} · REST API</span>
        </div>
        <div className="zn-term-out" aria-hidden="true">
          <div className="zn-term-cmd">
            {command.slice(0, shown)}
            {shown < command.length && <span className="zn-cursor" />}
          </div>
          <div className="zn-term-note">{note.slice(0, Math.max(0, shown - command.length))}</div>
        </div>
        {/* Screen readers get the whole answer at once, not letter by letter */}
        <p className="sr-only" aria-live="polite">
          {command}. {note}
        </p>
      </div>
    </div>
  );
};

export default ApiExplorer;
