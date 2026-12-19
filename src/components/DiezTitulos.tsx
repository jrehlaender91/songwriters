import { useEffect, useState } from "react";

const STORAGE_KEY = "songwriters-ejercicio-diez-titulos";
const TOTAL_SECONDS = 10 * 60;
const TARGET_TITLES = 10;
const MAX_PICKS = 2;

interface Concept {
  quien: string;
  siente: string;
  cambia: string;
}

interface SavedState {
  titles: string[];
  picks: number[];
  concepts: Record<number, Concept>;
}

const EMPTY_CONCEPT: Concept = { quien: "", siente: "", cambia: "" };

function load(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as SavedState;
  } catch {
    // sin almacenamiento disponible: el ejercicio funciona en memoria
  }
  return { titles: [], picks: [], concepts: {} };
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function conceptSentence(title: string, c: Concept) {
  const quien = c.quien.trim() || "___";
  const siente = c.siente.trim() || "___";
  const cambia = c.cambia.trim() || "___";
  return `«${title}»: ${quien}; siente ${siente}; al final, ${cambia}.`;
}

function looksLikeSeveralThings(text: string) {
  return /\sy\s/i.test(text.trim());
}

export default function DiezTitulos() {
  const [state, setState] = useState<SavedState>(load);
  const [draft, setDraft] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignorar
    }
  }, [state]);

  const isRunning = running && secondsLeft > 0;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  function addTitle() {
    const value = draft.trim();
    if (!value) return;
    setState((s) => ({ ...s, titles: [...s.titles, value] }));
    setDraft("");
  }

  function removeTitle(index: number) {
    setState((s) => {
      const titles = s.titles.filter((_, i) => i !== index);
      const shift = (i: number) => (i > index ? i - 1 : i);
      const concepts: Record<number, Concept> = {};
      for (const [k, v] of Object.entries(s.concepts)) {
        const i = Number(k);
        if (i !== index) concepts[shift(i)] = v;
      }
      return {
        titles,
        picks: s.picks.filter((p) => p !== index).map(shift),
        concepts,
      };
    });
  }

  function togglePick(index: number) {
    setState((s) => {
      if (s.picks.includes(index)) return { ...s, picks: s.picks.filter((p) => p !== index) };
      if (s.picks.length >= MAX_PICKS) return s;
      return { ...s, picks: [...s.picks, index] };
    });
  }

  function updateConcept(index: number, field: keyof Concept, value: string) {
    setState((s) => ({
      ...s,
      concepts: {
        ...s.concepts,
        [index]: { ...(s.concepts[index] ?? EMPTY_CONCEPT), [field]: value },
      },
    }));
  }

  function reset() {
    setState({ titles: [], picks: [], concepts: {} });
    setSecondsLeft(TOTAL_SECONDS);
    setRunning(false);
    setDraft("");
  }

  async function copyResult() {
    const lines = state.picks.map((i) =>
      conceptSentence(state.titles[i], state.concepts[i] ?? EMPTY_CONCEPT),
    );
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // portapapeles no disponible
    }
  }

  const count = state.titles.length;
  const timeUp = secondsLeft === 0;

  return (
    <div className="rounded-2xl border border-ink/10 bg-white/60 p-6 sm:p-8 space-y-8">
      {/* Paso 1: títulos */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold">1. Diez títulos</h3>
          <div className="flex items-center gap-3">
            <span
              className={`font-display text-2xl tabular-nums ${
                timeUp ? "text-accent" : "text-ink"
              }`}
              aria-live="off"
            >
              {formatTime(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              disabled={timeUp}
              className="rounded-full border border-ink/20 px-4 py-1.5 text-sm font-medium hover:bg-ink/5 disabled:opacity-30"
            >
              {isRunning ? "Pausar" : secondsLeft === TOTAL_SECONDS ? "Iniciar" : "Seguir"}
            </button>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTitle();
          }}
          className="flex gap-2"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribe un título y presiona Enter"
            className="flex-1 rounded-lg border border-ink/20 bg-paper px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Agregar
          </button>
        </form>

        <p className="text-xs text-ink/50 mt-2">
          {count} de {TARGET_TITLES} títulos
          {count >= TARGET_TITLES && " — ¡listo! Puedes seguir sumando o pasar al paso 2."}
          {timeUp && " · Se acabó el tiempo."}
        </p>

        {count > 0 && (
          <ul className="mt-4 divide-y divide-ink/10 rounded-lg border border-ink/10 bg-paper">
            {state.titles.map((title, i) => (
              <li key={`${title}-${i}`} className="flex items-center gap-3 px-3 py-2 text-sm">
                <span className="w-5 text-ink/40 tabular-nums">{i + 1}</span>
                <span className="flex-1">{title}</span>
                <button
                  type="button"
                  onClick={() => removeTitle(i)}
                  aria-label={`Quitar «${title}»`}
                  className="text-ink/40 hover:text-accent"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Paso 2: elegir dos */}
      {count >= MAX_PICKS && (
        <div>
          <h3 className="font-display text-lg font-semibold mb-1">2. Elige dos</h3>
          <p className="text-sm text-ink/60 mb-3">
            En clase, el grupo decide. Aquí marca los dos que más te intrigan.
          </p>
          <div className="flex flex-wrap gap-2">
            {state.titles.map((title, i) => {
              const picked = state.picks.includes(i);
              const blocked = !picked && state.picks.length >= MAX_PICKS;
              return (
                <button
                  key={`${title}-${i}`}
                  type="button"
                  onClick={() => togglePick(i)}
                  disabled={blocked}
                  aria-pressed={picked}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    picked
                      ? "border-accent bg-accent text-white"
                      : "border-ink/20 hover:border-accent disabled:opacity-30 disabled:hover:border-ink/20"
                  }`}
                >
                  {title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Paso 3: frase-concepto */}
      {state.picks.length > 0 && (
        <div>
          <h3 className="font-display text-lg font-semibold mb-1">3. Frase-concepto</h3>
          <p className="text-sm text-ink/60 mb-4">
            Completa quién, qué siente y qué cambia. Una sola emoción, un solo cambio.
          </p>
          <div className="space-y-6">
            {state.picks.map((i) => {
              const c = state.concepts[i] ?? EMPTY_CONCEPT;
              const warn = looksLikeSeveralThings(c.siente) || looksLikeSeveralThings(c.cambia);
              return (
                <div key={i} className="rounded-xl bg-paper-dim/60 p-4 space-y-3">
                  <p className="font-display font-semibold">«{state.titles[i]}»</p>
                  {(
                    [
                      ["quien", "Quién canta", "alguien vaciando el departamento de su abuela"],
                      ["siente", "Qué siente", "culpa por todo lo que nunca le preguntó"],
                      ["cambia", "Qué cambia", "decide llamar a su mamá"],
                    ] as const
                  ).map(([field, label, placeholder]) => (
                    <label key={field} className="block">
                      <span className="text-xs uppercase tracking-wide text-ink/50">{label}</span>
                      <input
                        value={c[field]}
                        onChange={(e) => updateConcept(i, field, e.target.value)}
                        placeholder={placeholder}
                        className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-sm focus:outline-none focus:border-accent"
                      />
                    </label>
                  ))}
                  <p className="text-sm text-ink/80 italic">{conceptSentence(state.titles[i], c)}</p>
                  {warn && (
                    <p className="text-xs text-accent-dark">
                      Ojo: hay una «y» en «qué siente» o «qué cambia». ¿Es una sola emoción y un solo
                      cambio, o son dos canciones?
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={copyResult}
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-dark"
            >
              {copied ? "¡Copiado!" : "Copiar mis frases"}
            </button>
          </div>
        </div>
      )}

      {count > 0 && (
        <div className="border-t border-ink/10 pt-4">
          <button
            type="button"
            onClick={reset}
            className="text-xs text-ink/50 hover:text-accent underline"
          >
            Empezar de nuevo
          </button>
        </div>
      )}
    </div>
  );
}
