import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-accent ${
    isActive ? "text-accent" : "text-ink/70"
  }`;

export default function Layout() {
  const { pathname } = useLocation();
  const inTest = ["/", "/test", "/resultado"].includes(pathname);
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-ink/10">
        <div className="mx-auto max-w-3xl px-6 py-5 flex items-center justify-between">
          <Link to="/temas" className="font-display text-lg font-semibold tracking-tight">
            Clase de songwriting
          </Link>
          <nav className="flex gap-6">
            <NavLink to="/temas" className={navLinkClass}>
              Temario
            </NavLink>
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-accent ${
                inTest ? "text-accent" : "text-ink/70"
              }`}
            >
              Test de fortalezas
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/10 mt-16">
        <div className="mx-auto max-w-3xl px-6 py-8 text-xs text-ink/50 leading-relaxed">
          <p>
            Marco conceptual inspirado en la teoría de tipos psicológicos de Carl Jung y en la
            relación entre estilo cognitivo y proceso creativo que explora Sheila Davis en{" "}
            <em>The Songwriter's Idea Book</em> (1992). Preguntas, textos y perfiles de esta
            página son de elaboración propia para uso educativo.
          </p>
        </div>
      </footer>
    </div>
  );
}
