import { useId, useState } from "react";

type Message = [from: number, to: number, label: string];
const actors = ["Servicio", "Caché", "Base de datos"];
const lookup: Message = [0, 1, "Buscar código"];
const routes = {
  hit: {
    label: "Código en caché",
    messages: [lookup, [1, 0, "URL de destino"]],
    result: "El servicio ya tiene el destino y responde con HTTP 301.",
  },
  miss: {
    label: "Código fuera de caché",
    messages: [
      lookup,
      [1, 0, "Sin entrada"],
      [0, 2, "Buscar código"],
      [2, 0, "URL de destino"],
      [0, 1, "Guardar con caducidad"],
      [1, 0, "Guardado"],
    ],
    result:
      "El servicio responde con HTTP 301. Otra réplica podrá encontrar el destino en la caché compartida.",
  },
} satisfies Record<
  string,
  { label: string; messages: Message[]; result: string }
>;

export default function CacheRoute() {
  const [scenario, setScenario] = useState<keyof typeof routes>("hit");
  const marker = useId();
  const route = routes[scenario];
  const positions = [36, 180, 321];
  return (
    <figure className="my-8 rounded-xl border border-border bg-card p-4 sm:p-6">
      <figcaption className="font-semibold">
        Recorrido de una redirección
      </figcaption>
      <div
        className="my-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Estado de la caché"
      >
        {(["hit", "miss"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === scenario}
            onClick={() => setScenario(key)}
            className="min-h-11 rounded-md border border-border px-3 text-sm aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {routes[key].label}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 370 ${52 + route.messages.length * 38}`}
        className="mx-auto block w-full max-w-xl rounded-lg bg-muted"
        role="img"
        aria-label={route.messages
          .map(
            ([from, to, label]) =>
              `${actors[from]} a ${actors[to]}: ${label}`,
          )
          .join(". ")}
      >
        <defs>
          <marker
            id={marker}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0 L8 4 L0 8 Z" fill="currentColor" />
          </marker>
        </defs>
        {actors.map((name, i) => (
          <g key={name}>
            <text
              x={positions[i]}
              y="22"
              textAnchor="middle"
              fill="currentColor"
              fontSize="11"
            >
              {name}
            </text>
            <line
              x1={positions[i]}
              x2={positions[i]}
              y1="30"
              y2="100%"
              stroke="currentColor"
              strokeDasharray="2 4"
              opacity=".23"
            />
          </g>
        ))}
        <g key={scenario}>
          {route.messages.map(([from, to, label], i) => {
            const y = 55 + i * 38;
            return (
              <g
                key={i}
                className="motion-safe:animate-[base62-reveal_240ms_ease-out_both]"
                style={{ animationDelay: `${i * 170}ms` }}
              >
                <line
                  x1={positions[from]}
                  x2={positions[to]}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  markerEnd={`url(#${marker})`}
                />
                <text
                  x={(positions[from] + positions[to]) / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="11"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <p className="mt-4 text-sm" aria-live="polite">
        {route.result}
      </p>
    </figure>
  );
}
