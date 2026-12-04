import { useState } from "react";

const spanishSteps = [
  {
    title: "Guardar el avance",
    message:
      "Al completar los primeros 200 números, Go guarda 200 en PostgreSQL.",
  },
  {
    title: "Perder el contador en memoria",
    message:
      "El proceso cae justo después de usar el 237. En PostgreSQL sigue constando 200.",
  },
  {
    title: "Saltar el tramo dudoso",
    message:
      "Al arrancar, Go suma 100 al avance guardado y registra 300. Así evita volver a usar cualquier número del 200 al 299.",
  },
  {
    title: "Reanudar en el 300",
    message:
      "La siguiente asignación es el 300. Quedan 700 números aprovechables del rango original.",
  },
];

const englishSteps = [
  {
    title: "Save progress",
    message:
      "After the first 200 numbers are used, Go saves 200 in PostgreSQL.",
  },
  {
    title: "Lose the in-memory counter",
    message:
      "The process crashes just after using 237. PostgreSQL still holds 200.",
  },
  {
    title: "Skip the uncertain block",
    message:
      "On startup, Go adds 100 to the saved count and records 300. This avoids reusing any number from 200 to 299.",
  },
  {
    title: "Resume at 300",
    message:
      "The next number issued is 300. There are 700 usable numbers left in the original range.",
  },
];

export default function RangeRecovery({ lang = "es" }: { lang?: "es" | "en" }) {
  const english = lang === "en";
  const steps = english ? englishSteps : spanishSteps;
  const [index, setIndex] = useState(0);
  const skipped = index >= 2;
  const resumed = index === steps.length - 1;
  const { title, message } = steps[index];

  return (
    <figure
      id="range-recovery"
      className="my-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground"
    >
      <figcaption className="border-b border-border px-4 py-4 font-semibold sm:px-6">
        {english
          ? "From saved progress to the next number"
          : "Del último registro al siguiente número"}
      </figcaption>
      <div className="space-y-4 p-4 sm:p-6">
        <div aria-hidden="true">
          <div className="grid h-5 grid-cols-[2fr_1fr_7fr] gap-0.5 overflow-hidden rounded bg-card">
            <div className="bg-current text-custom-blue" />
            <div
              className={`relative overflow-hidden bg-muted ${skipped ? "bg-[repeating-linear-gradient(135deg,transparent_0_3px,currentColor_3px_4px,transparent_4px_7px)] text-muted-foreground" : ""}`}
            >
              <div
                className="h-full w-[38%] origin-left bg-current text-custom-blue motion-safe:transition-transform motion-safe:duration-300"
                style={{ transform: `scaleX(${index === 1 ? 1 : 0})` }}
              />
            </div>
            <div className="relative bg-muted">
              <div
                className={`absolute inset-y-0 left-0 w-1 bg-current text-custom-blue motion-safe:transition-opacity motion-safe:duration-300 ${resumed ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="block font-mono font-semibold">0–199</span>
              {english ? "Recorded" : "Registrado"}
            </div>
            <div>
              <span className="block font-mono font-semibold">200–299</span>
              {skipped
                ? english
                  ? "Skipped"
                  : "Descartado"
                : index === 1
                  ? english
                    ? "Partly used"
                    : "Uso parcial"
                  : english
                    ? "Unused"
                    : "Sin usar"}
            </div>
            <div>
              <span className="block font-mono font-semibold">300–999</span>
              {resumed
                ? english
                  ? "Resumed"
                  : "Reanudado"
                : english
                  ? "Unused"
                  : "Sin usar"}
            </div>
          </div>
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="min-h-24 rounded-lg bg-muted p-3 text-sm sm:min-h-20"
        >
          <p className="font-semibold">{title}</p>
          <p className="mt-1">{message}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm enabled:hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            disabled={index === 0}
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
          >
            {english ? "Previous step" : "Paso anterior"}
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => setIndex((current) => (current + 1) % steps.length)}
          >
            {resumed
              ? english
                ? "Back to start"
                : "Volver al inicio"
              : english
                ? "Next step"
                : "Siguiente paso"}
          </button>
        </div>
      </div>
    </figure>
  );
}
