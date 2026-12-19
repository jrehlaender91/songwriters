import { Link } from "react-router-dom";
import { TOPICS } from "../data/temas";

export default function Temario() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-display text-sm uppercase tracking-[0.2em] text-accent mb-3">
        Clase de songwriting
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight mb-4">Temario</h1>
      <p className="text-ink/70 leading-relaxed mb-10 max-w-xl">
        Once temas para pasar de una idea suelta a una canción terminada. Cada tema tiene un
        objetivo claro, conceptos con ejemplos y un ejercicio para trabajar en clase o en casa.
      </p>

      <ol className="space-y-3">
        {TOPICS.map((topic) => {
          const available = Boolean(topic.lesson);
          const card = (
            <div
              className={`flex gap-4 rounded-xl border p-5 transition-colors ${
                available
                  ? "border-ink/15 bg-white/60 hover:border-accent"
                  : "border-ink/10 opacity-60"
              }`}
            >
              <span className="font-display text-2xl font-semibold text-accent w-8 shrink-0">
                {topic.number}
              </span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-lg font-semibold">{topic.title}</h2>
                  {!available && (
                    <span className="text-xs uppercase tracking-wide text-ink/50 shrink-0">
                      Pronto
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink/65 mt-1 leading-relaxed">{topic.objective}</p>
              </div>
            </div>
          );
          return (
            <li key={topic.slug}>
              {available ? <Link to={`/temas/${topic.slug}`}>{card}</Link> : card}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
