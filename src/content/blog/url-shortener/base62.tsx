import { useEffect, useState } from "react";

const alphabet =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const decimal = 123456789123;
const divisions = [];

for (let dividend = decimal; dividend > 0;) {
  const quotient = Math.floor(dividend / alphabet.length);
  const remainder = dividend % alphabet.length;
  divisions.push({ dividend, quotient, remainder, digit: alphabet[remainder] });
  dividend = quotient;
}

export default function Base62({ lang = "es" }: { lang?: "es" | "en" }) {
  const english = lang === "en";
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const complete = index === divisions.length - 1;
  const { dividend, quotient, remainder, digit } = divisions[index];
  const result = divisions
    .slice(0, index + 1)
    .map(({ digit }) => digit)
    .reverse()
    .join("");

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!playing || complete) return;
    const timer = window.setTimeout(() => {
      if (index + 1 === divisions.length - 1) setPlaying(false);
      setIndex(index + 1);
    }, 2300);
    return () => window.clearTimeout(timer);
  }, [complete, index, playing]);

  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
      <figcaption className="border-b border-border px-4 py-4 font-semibold sm:px-6">
        {english ? "From decimal to base 62" : "De decimal a base 62"}
      </figcaption>
      <div className="space-y-4 p-4 sm:p-6">
        <div
          aria-live={playing ? "off" : "polite"}
          className="rounded-lg bg-muted p-4 sm:p-5"
        >
          <div className="text-sm text-muted-foreground">
            {english
              ? `Division ${index + 1} of ${divisions.length}`
              : `División ${index + 1} de ${divisions.length}`}
          </div>
          <div
            key={index}
            className="mt-2 text-sm sm:text-lg motion-safe:animate-[base62-reveal_240ms_ease-out]"
          >
            <div className="overflow-x-auto rounded-lg border border-border bg-card p-3 sm:p-5">
              <div className="grid w-fit grid-cols-[auto_auto] font-mono text-sm tabular-nums sm:text-base">
                <div className="pr-3 font-semibold">{dividend}</div>
                <div className="border-b border-l border-current px-2 font-semibold">
                  {alphabet.length}
                </div>
                <div
                  className="pr-3 pt-1 text-right font-semibold"
                  aria-label={`${english ? "Remainder" : "Resto"} ${remainder}`}
                >
                  {remainder}
                </div>
                <div
                  className="px-2 pt-1 font-semibold"
                  aria-label={`${english ? "Quotient" : "Cociente"} ${quotient}`}
                >
                  {quotient}
                </div>
              </div>
            </div>
            <div className="mt-3 text-sm">
              {english ? "The remainder" : "El resto"}{" "}
              <strong>{remainder}</strong>{" "}
              {english ? "gives the character" : "aporta el carácter"}{" "}
              <strong className="rounded border border-border bg-card px-2 py-1">
                {digit}
              </strong>
              .
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-sm text-muted-foreground">
            {complete
              ? english
                ? "Seven-character code"
                : "Código de siete caracteres"
              : english
                ? "Partial code"
                : "Código parcial"}
          </span>
          <code
            key={result}
            className="text-xl font-semibold text-custom-blue motion-safe:animate-[base62-reveal_240ms_ease-out]"
          >
            {result}
          </code>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted"
            onClick={() => {
              if (complete) setIndex(0);
              setPlaying(!playing);
            }}
          >
            {english
              ? playing
                ? "Pause"
                : complete
                  ? "Replay"
                  : "Play"
              : playing
                ? "Pausar"
                : complete
                  ? "Repetir"
                  : "Reproducir"}
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted disabled:opacity-50"
            disabled={index === 0}
            onClick={() => {
              setPlaying(false);
              setIndex(index - 1);
            }}
          >
            {english ? "Previous" : "Anterior"}
          </button>
          <button
            type="button"
            className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted disabled:opacity-50"
            disabled={complete}
            onClick={() => {
              setPlaying(false);
              setIndex(index + 1);
            }}
          >
            {english ? "Next" : "Siguiente"}
          </button>
        </div>
      </div>
    </figure>
  );
}
