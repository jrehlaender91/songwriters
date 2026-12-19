import { Link, Navigate, useParams } from "react-router-dom";

// Con HashRouter el hash de la URL es la ruta, así que los anclas internas se resuelven con scroll.
function scrollToId(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
}

import DiezTitulos from "../components/DiezTitulos";
import { TOPICS, getTopic } from "../data/temas";

export default function Tema() {
  const { slug = "" } = useParams();
  const topic = getTopic(slug);

  if (!topic || !topic.lesson) return <Navigate to="/temas" replace />;

  const { lesson } = topic;
  const next = TOPICS.find((t) => t.number === topic.number + 1);

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link to="/temas" className="text-sm text-ink/50 hover:text-accent">
        ← Temario
      </Link>

      <header className="mt-6 mb-10">
        <p className="font-display text-sm uppercase tracking-[0.2em] text-accent mb-3">
          Tema {topic.number}
        </p>
        <h1 className="font-display text-4xl font-semibold leading-tight mb-4">{topic.title}</h1>
        <div className="rounded-xl bg-paper-dim/70 p-5">
          <p className="text-xs uppercase tracking-wide text-ink/50 mb-1">Objetivo</p>
          <p className="font-display text-lg leading-snug">{topic.objective}</p>
        </div>
      </header>

      <nav aria-label="En este tema" className="mb-12 text-sm">
        <ol className="flex flex-wrap gap-x-5 gap-y-1 text-ink/60">
          {lesson.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={scrollToId(s.id)} className="hover:text-accent">
                {s.title.split(":")[0]}
              </a>
            </li>
          ))}
          <li>
            <a href="#ejercicio" onClick={scrollToId("ejercicio")} className="hover:text-accent">
              Ejercicio
            </a>
          </li>
        </ol>
      </nav>

      <div className="space-y-14">
        {lesson.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{s.title}</h2>
            <p className="text-ink/75 leading-relaxed mb-5">{s.intro}</p>

            {s.points && (
              <dl className="space-y-3 mb-5">
                {s.points.map((p) => (
                  <div key={p.label} className="rounded-xl border border-ink/10 p-4">
                    <dt className="font-display font-semibold text-plum mb-1">{p.label}</dt>
                    <dd className="text-sm text-ink/75 leading-relaxed">{p.text}</dd>
                  </div>
                ))}
              </dl>
            )}

            {s.example && (
              <div className="rounded-xl bg-paper-dim/70 p-5 mb-5">
                <p className="text-xs uppercase tracking-wide text-accent font-medium mb-1">
                  {s.example.title}
                </p>
                <p className="text-sm text-ink/80 leading-relaxed">{s.example.body}</p>
              </div>
            )}

            {s.tip && (
              <p className="text-sm text-accent-dark border-l-2 border-accent pl-4 leading-relaxed">
                <span className="font-medium">Para practicar: </span>
                {s.tip}
              </p>
            )}
          </section>
        ))}

        <section id="ejercicio" className="scroll-mt-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{lesson.exercise.title}</h2>
          <p className="text-ink/75 leading-relaxed mb-6">{lesson.exercise.intro}</p>
          <DiezTitulos />
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold mb-3">Para profundizar</h2>
          <ul className="space-y-3">
            {lesson.references.map((r) => (
              <li key={r.title} className="text-sm leading-relaxed">
                <span className="font-medium">{r.title}.</span>{" "}
                <span className="text-ink/65">{r.note}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {next && (
        <div className="mt-16 border-t border-ink/10 pt-6 flex justify-between text-sm">
          <Link to="/temas" className="text-ink/50 hover:text-accent">
            Ver todo el temario
          </Link>
          <span className="text-ink/40">
            Siguiente: {next.number}. {next.title} (pronto)
          </span>
        </div>
      )}
    </div>
  );
}
