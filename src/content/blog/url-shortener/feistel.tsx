import { useState } from "react";

const inputs = ["0000001", "0000002", "0000003", "0000004"];
const codes = ["Qr7nB3s", "Du9My1i", "v4Ka8Px", "2tX6cLm"];
const outputs = [1, 3, 0, 2];

export default function Feistel({ lang = "es" }: { lang?: "es" | "en" }) {
  const english = lang === "en";
  const [selected, setSelected] = useState(0);
  const y = (row: number) => 50 + row * 39;
  const path = (input: number) =>
    `M99 ${y(input)} C135 ${y(input)},165 ${y(outputs[input])},201 ${y(outputs[input])}`;
  return (
    <figure className="my-8 rounded-xl border border-border bg-card p-4 sm:p-6">
      <figcaption className="font-semibold">
        {english
          ? "Four inputs, four outputs"
          : "Cuatro entradas, cuatro salidas"}
      </figcaption>
      <svg
        viewBox="0 0 300 190"
        className="mx-auto my-3 block w-full max-w-sm"
        aria-label={inputs
          .map(
            (input, i) =>
              `${input} ${english ? "to" : "a"} ${codes[outputs[i]]}`,
          )
          .join(". ")}
        role="img"
      >
        <g fill="currentColor" textAnchor="middle" fontSize="12">
          <text x="54" y="22">
            {english ? "Counter" : "Contador"}
          </text>
          <text x="246" y="22">
            {english ? "Cipher output" : "Cifrado"}
          </text>
        </g>
        {outputs.map((_, i) => (
          <path
            key={i}
            d={path(i)}
            fill="none"
            stroke="currentColor"
            opacity=".22"
          />
        ))}
        <path
          key={selected}
          d={path(selected)}
          pathLength="1"
          strokeDasharray="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-custom-blue motion-safe:animate-[feistel-link_600ms_ease-out]"
        />
        {outputs.map((_, i) => (
          <g key={i} textAnchor="middle" fontSize="15">
            {[54, 246].map((x, side) => {
              const active = i === (side ? outputs[selected] : selected);
              return (
                <g key={x}>
                  <rect
                    x={x - 45}
                    y={y(i) - 14}
                    width="90"
                    height="28"
                    rx="6"
                    fill={active ? "var(--foreground)" : "var(--muted)"}
                  />
                  <text
                    x={x}
                    y={y(i) + 5}
                    fill={active ? "var(--background)" : "var(--foreground)"}
                  >
                    {side ? codes[i] : inputs[i]}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span aria-live="polite">
          {inputs[selected]} → {codes[outputs[selected]]}
        </span>
        <button
          type="button"
          className="min-h-11 rounded-md border border-border px-3 text-sm hover:bg-muted"
          onClick={() => setSelected((selected + 1) % outputs.length)}
        >
          {english ? "Next pair" : "Siguiente par"}
        </button>
      </div>
    </figure>
  );
}
