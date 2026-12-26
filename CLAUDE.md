# Tu Estilo Creativo (songwriters)

Sitio para estudiantes de songwriting: un test de 24 preguntas sobre su estilo creativo y el temario de la clase. Todo el texto está en español.

## Comandos

```bash
npm install
npm run dev
npm run build    # revisa tipos y compila
npm run lint     # oxlint
```

## Stack

React 19, TypeScript, Vite, Tailwind 4, React Router con `HashRouter`. No hay backend ni variables de entorno.

## Estructura

- `src/data/content.ts`: preguntas, dimensiones y perfiles de resultado
- `src/data/temas.ts`: temario; un tema sin `lesson` aparece como "pronto"
- `src/lib/scoring.ts`: cálculo del resultado
- `src/pages/`: `Home`, `Test`, `Resultado`, `Temario`, `Tema`

## Reglas

- **Cada push a `main` publica el sitio** en GitHub Pages. Trabaja en una rama.
- **Rutas:** GitHub Pages usa la base `/songwriters/` y Vercel usa `/`. No escribas rutas absolutas a archivos.
- **Puntaje:** cada respuesta va de -2 (`textA`, letra `low`) a +2 (`textB`, letra `high`). Al agregar preguntas, respeta esa dirección.
- **Datos del alumno:** se guardan solo en su `localStorage`. El sitio debe seguir funcionando si no está disponible.
- **Contenido:** los textos son redacción original. No copies pasajes de libros, y no incluyas letras de canciones con derechos.

## Claude Code

Un hook (`.claude/hooks/check.sh`) revisa tipos y lint antes de que Claude termine.
