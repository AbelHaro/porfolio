import { useState } from "react";

const steps = [
  { filled: [0, 0], active: 0, message: "PostgreSQL reserva del 0 al 999." },
  {
    filled: [0.6, 0],
    active: 0,
    message: "El contador en Go asigna del 0 al 599 en memoria.",
  },
  {
    filled: [1, 0],
    active: 0,
    message: "Al entregar el 999, Go agota el primer rango.",
  },
  {
    filled: [1, 0],
    active: 1,
    message: "Go pide otro rango. PostgreSQL reserva del 1000 al 1999.",
  },
  {
    filled: [1, 0.3],
    active: 1,
    message: "Go sigue asignando en memoria a partir del 1000.",
  },
];

const ranges = ["0–999", "1000–1999"];

export default function CounterRanges() {
  const [index, setIndex] = useState(0);
  const { filled, active, message } = steps[index];
  const complete = index === steps.length - 1;

  return (
    <figure
      id="counter-ranges"
      className="my-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground"
    >
      <figcaption className="border-b border-border px-4 py-4 font-semibold sm:px-6">
        Del primer rango al siguiente
      </figcaption>
      <div className="space-y-4 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-5" aria-hidden="true">
          {ranges.map((range, position) => (
            <div key={range} className="min-w-0">
              <div className="font-mono text-sm font-semibold tabular-nums">
                {range}
              </div>
              <div
                className={`mt-2 overflow-hidden rounded-md border p-1 ${position === active ? "border-current text-custom-blue" : "border-border text-muted-foreground"}`}
              >
                <div className="h-3 rounded-sm bg-muted">
                  <div
                    className="h-full origin-left rounded-sm bg-current motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out"
                    style={{ transform: `scaleX(${filled[position]})` }}
                  />
                </div>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {position < active || filled[position] === 1
                  ? "Agotado"
                  : position === active
                    ? "Reservado"
                    : "Disponible"}
              </div>
            </div>
          ))}
        </div>
        <p aria-live="polite" className="min-h-12 text-sm">
          {message}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm enabled:hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            disabled={index === 0}
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
          >
            Paso anterior
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => setIndex((current) => (current + 1) % steps.length)}
          >
            {complete ? "Volver al inicio" : "Siguiente paso"}
          </button>
        </div>
      </div>
    </figure>
  );
}
