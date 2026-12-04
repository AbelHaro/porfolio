import diagramSvg from "./svg/shorten-url.svg?raw";
import client from "./svg/client.svg?url";
import server from "./svg/server.svg?url";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const originalUrl = "https://www.google.com/search?q=instalar+nodejs";
const shortCode = "Du9My1i";
const shortUrl = `https://url-shortener.com/${shortCode}`;
const flows = {
  shorten: {
    title: "Crear un enlace corto",
    inputLabel: "URL original",
    outputLabel: "URL corta generada",
    input: originalUrl,
    output: shortUrl,
    steps: [
      "El cliente envía la URL larga.",
      "El servidor genera el código.",
      "El servidor devuelve la URL corta con el código.",
    ],
  },
  unshorten: {
    title: "Abrir un enlace corto",
    inputLabel: "URL corta",
    outputLabel: "Destino de la redirección",
    input: shortUrl,
    output: originalUrl,
    steps: [
      "El navegador solicita la URL corta.",
      "El servidor busca la URL original asociada al código Du9My1i.",
      "El servidor responde con una redirección y el navegador abre la URL original.",
    ],
  },
};

const englishFlows = {
  shorten: {
    title: "Create a short link",
    inputLabel: "Original URL",
    outputLabel: "Generated short URL",
    input: originalUrl,
    output: shortUrl,
    steps: [
      "The client sends the long URL.",
      "The server generates the code.",
      "The server returns the short URL with the code.",
    ],
  },
  unshorten: {
    title: "Open a short link",
    inputLabel: "Short URL",
    outputLabel: "Redirect destination",
    input: shortUrl,
    output: originalUrl,
    steps: [
      "The browser requests the short URL.",
      "The server looks up the original URL for code Du9My1i.",
      "The server sends a redirect, and the browser opens the original URL.",
    ],
  },
};

function createDiagram(input: string, output: string, lang: "es" | "en") {
  const queryStart = output.indexOf("?");
  const responsePath = queryStart < 0 ? output : output.slice(0, queryStart);
  const responseQuery = queryStart < 0 ? "" : output.slice(queryStart);
  return {
    __html: diagramSvg
      .replace("__CLIENT__", () => client.replaceAll("&", "&amp;"))
      .replace("__SERVER__", () => server.replaceAll("&", "&amp;"))
      .replace("__REQUEST_URL__", input)
      .replace("__RESPONSE_Y__", responseQuery ? "34" : "40")
      .replace("__RESPONSE_PATH__", () => responsePath)
      .replace("__RESPONSE_QUERY__", () =>
        responseQuery.replaceAll("&", "&amp;"),
      )
      .replace("__CODE__", shortCode)
      .replace("__CLIENT_LABEL__", lang === "en" ? "Client" : "Cliente")
      .replace("__SERVER_LABEL__", lang === "en" ? "Server" : "Servidor")
      .replace(
        "__DIAGRAM_LABEL__",
        lang === "en"
          ? "A request and response between the client and the server"
          : "Intercambio de una solicitud y una respuesta entre el cliente y el servidor",
      ),
  };
}

const diagrams = {
  es: {
    shorten: createDiagram(originalUrl, shortUrl, "es"),
    unshorten: createDiagram(shortUrl, originalUrl, "es"),
  },
  en: {
    shorten: createDiagram(originalUrl, shortUrl, "en"),
    unshorten: createDiagram(shortUrl, originalUrl, "en"),
  },
};

export default function ShortenUrl({
  mode = "shorten",
  lang = "es",
}: {
  mode?: keyof typeof flows;
  lang?: "es" | "en";
}) {
  const english = lang === "en";
  const flow = (english ? englishFlows : flows)[mode];
  const root = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [step, setStep] = useState(2);
  const [paused, setPaused] = useState(true);
  const pausedRef = useRef(true);

  useEffect(() => {
    const element = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    pausedRef.current = motion.matches;
    setPaused(motion.matches);
    const context = gsap.context(() => {
      const packet = element.querySelector("[data-packet]");
      const outbound = element.querySelector("[data-outbound]");
      const inbound = element.querySelector("[data-inbound]");
      const code = element.querySelector("[data-code]");
      const result = element.querySelector("[data-result]");
      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 4 });
      timeline.current = tl;
      tl.call(() => setStep(0))
        .set(packet, { attr: { transform: "translate(0 0)" }, opacity: 0 })
        .set([code, result, inbound], { autoAlpha: 0 })
        .set(outbound, { autoAlpha: 1 })
        .to(packet, { opacity: 1, duration: 0.2 })
        .to(packet, {
          attr: { transform: "translate(240 0)" },
          duration: 3,
          ease: "power1.inOut",
        })
        .to(packet, { opacity: 0, duration: 0.15 })
        .call(() => setStep(1))
        .to(code, { autoAlpha: 1, duration: 0.5 })
        .to({}, { duration: 2.8 })
        .call(() => setStep(2))
        .set(outbound, { autoAlpha: 0 })
        .set(inbound, { autoAlpha: 1 })
        .set(packet, { attr: { transform: "translate(240 0)" }, opacity: 1 })
        .to(packet, {
          attr: { transform: "translate(0 0)" },
          duration: 3,
          ease: "power1.inOut",
        })
        .to(packet, { opacity: 0, duration: 0.2 })
        .to(result, { autoAlpha: 1, duration: 0.4 });
      if (motion.matches) tl.progress(1);
    }, element);
    const sync = () => {
      const bounds = element.getBoundingClientRect();
      visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      timeline.current?.paused(
        pausedRef.current || !visible || document.hidden,
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const motionChange = () => {
      pausedRef.current = motion.matches;
      setPaused(motion.matches);
      if (motion.matches) timeline.current?.progress(1);
      sync();
    };
    observer.observe(element);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", motionChange);
    // Keep visibility checks available to the playback control.
    const onPlayback = () => sync();
    element.addEventListener("playbackchange", onPlayback);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", motionChange);
      element.removeEventListener("playbackchange", onPlayback);
      context.revert();
      timeline.current = null;
    };
  }, [mode]);

  function toggle() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    root.current?.dispatchEvent(new Event("playbackchange"));
  }

  return (
    <section
      ref={root}
      aria-label={flow.title}
      className="my-8 overflow-hidden rounded-xl border border-border bg-card text-card-foreground"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <span className="text-sm font-medium">{flow.title}</span>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          className="min-h-11 rounded-md border border-border px-3 text-xs hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {english
            ? paused
              ? "Play"
              : "Pause"
            : paused
              ? "Reproducir"
              : "Pausar"}
        </button>
      </div>
      <div className="px-5 pt-5">
        <p className="text-xs text-muted-foreground">{flow.inputLabel}</p>
        <p className="mt-1 break-all text-sm">{flow.input}</p>
      </div>
      <div
        className="mx-3 my-4 rounded-lg border border-border bg-muted/45 [--diagram-accent:#315b9c] dark:[--diagram-accent:#9bbaff] sm:mx-5"
        dangerouslySetInnerHTML={diagrams[lang][mode]}
      />
      <div className="border-t border-border px-5 py-5">
        <ol className="!m-0 !list-none space-y-2 !p-0 text-sm">
          {flow.steps.map((description, index) => (
            <li
              key={description}
              aria-current={step === index ? "step" : undefined}
              className={
                step === index
                  ? "rounded-md bg-muted px-3 py-2 font-semibold text-foreground"
                  : "px-3 py-2 text-muted-foreground"
              }
            >
              {index + 1}. {description}
            </li>
          ))}
        </ol>
        <div
          data-result
          className="mt-3 rounded-lg border border-border bg-muted p-3"
        >
          <p className="text-xs text-muted-foreground">{flow.outputLabel}</p>
          <p className="mt-1 break-all text-sm font-medium">{flow.output}</p>
        </div>
      </div>
    </section>
  );
}
