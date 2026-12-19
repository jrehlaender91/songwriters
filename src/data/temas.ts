// Temario de la clase de songwriting.
// Los títulos y objetivos vienen del documento "Temario de songwriting (clase semestral)".
// Solo los temas con `lesson` tienen página de contenido; el resto aparece como "pronto".

export interface LessonSection {
  id: string;
  title: string;
  intro: string;
  points?: { label: string; text: string }[];
  example?: { title: string; body: string };
  tip?: string;
}

export interface Lesson {
  sections: LessonSection[];
  exercise: { id: "diez-titulos"; title: string; intro: string };
  references: { title: string; note: string }[];
}

export interface Topic {
  number: number;
  slug: string;
  title: string;
  objective: string;
  lesson?: Lesson;
}

const ideaConceptoHook: Lesson = {
  sections: [
    {
      id: "concepto",
      title: "El concepto: tu canción en una oración",
      intro:
        "Antes de escribir una sola línea, intenta completar tres huecos: «Canta ___; siente ___; al final, ___». Si no puedes decir de qué trata en una frase, lo más probable es que la letra tampoco lo diga con claridad.",
      points: [
        { label: "Quién", text: "Una voz concreta que canta: no «alguien», sino una persona en una situación." },
        { label: "Qué siente", text: "Una emoción principal. Puede tener matices, pero una sola manda." },
        { label: "Qué cambia", text: "Lo que pasa entre el primer verso y el último: una decisión, un descubrimiento, una pérdida. Sin cambio, la canción se queda describiendo." },
      ],
      example: {
        title: "Concepto flojo vs. concepto enfocado",
        body:
          "Flojo: «Una canción sobre el amor, la nostalgia y lo difícil que es crecer». Son tres canciones en una. Enfocado: «Alguien que vacía el departamento de su abuela y se da cuenta de que la extraña más por las preguntas que nunca le hizo». Hay quién, hay emoción y hay un descubrimiento.",
      },
      tip: "Detector de «tres canciones a la vez»: si tu frase lleva dos o más «y», probablemente necesitas elegir una. Lo demás puede ser otra canción.",
    },
    {
      id: "titulo",
      title: "El título como punto de partida",
      intro:
        "El título no es solo la etiqueta final: puede ser lo primero que escribes. Un buen título contiene ya la idea de la canción y te da una brújula para decidir qué entra y qué no.",
      points: [
        { label: "Con giro o doble sentido", text: "Se lee de una manera al principio y de otra al terminar la canción. «Every Breath You Take» (The Police) suena romántico y, al oír la letra, inquieta." },
        { label: "Como pregunta", text: "Deja al oyente trabajando. «¿Dónde jugarán los niños?» (Maná) es la canción entera planteada en una pregunta." },
        { label: "Como imperativo", text: "Habla directo a alguien. «Imagine» (John Lennon) es una instrucción que convierte al oyente en parte de la canción." },
        { label: "Como imagen", text: "Una escena que se queda en la cabeza. «Ojalá que llueva café» (Juan Luis Guerra) condensa un deseo en una imagen imposible y concreta." },
      ],
      tip: "Escribir desde el título también sirve cuando estás atorado: elige uno de tu lista y responde «¿quién lo diría y por qué ahora?».",
    },
    {
      id: "hook",
      title: "El hook: lo que se queda",
      intro:
        "El hook es el elemento que hace que una canción se recuerde y se reconozca. No es solo «la parte pegajosa del coro»: puede vivir en distintos lugares de la canción.",
      points: [
        { label: "De letra", text: "Una frase o una palabra que se graba, casi siempre el título." },
        { label: "Melódico", text: "Un giro de melodía que el oyente puede cantar sin la letra." },
        { label: "Rítmico", text: "Un patrón que se reconoce al instante: el pisa-pisa-aplauso de «We Will Rock You» (Queen)." },
        { label: "Instrumental", text: "Un riff o una línea instrumental: el inicio de «Smoke on the Water» (Deep Purple)." },
        { label: "De producción", text: "Un sonido o un tratamiento de la voz que identifica la canción: el efecto vocal de «Believe» (Cher)." },
      ],
      example: {
        title: "Dónde y cuántas veces",
        body:
          "Ubicación habitual: al inicio o al final del coro, o en la primera línea de la canción. Repetición: lo suficiente para que se asiente, no tanto que canse. Una canción puede tener más de un hook, pero conviene saber cuál es el principal.",
      },
      tip: "Ejercicio de escucha: toma una canción que te guste y marca con la mano cada vez que aparece el hook. ¿De qué tipo es? ¿Cuánto tarda en llegar?",
    },
    {
      id: "promesa",
      title: "Promesa y entrega",
      intro:
        "El título crea una expectativa. Cuando alguien lee «Última llamada», espera urgencia, un cierre, algo que se acaba. Los versos y el coro tienen que cumplir esa promesa.",
      points: [
        { label: "Prometer", text: "¿Qué espera sentir o escuchar alguien al leer solo el título?" },
        { label: "Entregar", text: "¿Cada sección aporta algo que acerca la canción a esa promesa?" },
        { label: "Sorprender", text: "Cumplir no significa ser obvio: se puede entregar por un camino inesperado, siempre que el destino sea el que el título anunció." },
      ],
      tip: "Prueba rápida: lee solo el título y escribe qué esperas de la canción. Después compara con tu borrador. Si no coinciden, cambia el título o la letra.",
    },
    {
      id: "fuentes",
      title: "De dónde salen las ideas",
      intro:
        "Las ideas rara vez llegan cuando te sientas a escribir; llegan mientras vives. Lo que sí puedes hacer es tener dónde atraparlas y un hábito para trabajarlas.",
      points: [
        { label: "Libreta de frases oídas", text: "Cosas que dice la gente en la calle, en el transporte, en la cocina. Lo cotidiano suele sonar más verdadero que lo «poético»." },
        { label: "Notas de voz", text: "Para cuando una melodía o una frase aparece en movimiento y no puedes escribir." },
        { label: "Conversaciones y titulares", text: "Una frase de un amigo o un encabezado de noticias que te incomode o te intrigue." },
        { label: "Object writing", text: "Ejercicio de Pat Pattison: 10 minutos al día escribiendo sobre un objeto o lugar con todos los sentidos (él trabaja con siete: los cinco clásicos más las sensaciones internas del cuerpo y el movimiento). Sin rimar, sin editar, sin que sea una letra: es entrenamiento de observación." },
      ],
    },
  ],
  exercise: {
    id: "diez-titulos",
    title: "Ejercicio: 10 títulos en 10 minutos",
    intro:
      "Escribe diez títulos posibles en diez minutos, sin juzgarlos. Después elige dos y escribe la frase-concepto de cada uno. En clase, el grupo elige cuáles trabajar.",
  },
  references: [
    { title: "Writing Better Lyrics — Pat Pattison", note: "Cap. 1 (Object Writing) y cap. 4 (hoja de trabajo para enfocar la idea)." },
    { title: "Songwriting: Essential Guide to Lyric Form and Structure — Pat Pattison", note: "Cap. 7 (Hook Placement and Focus): dónde poner el hook y cómo enfocarlo." },
    { title: "Great Songwriting Techniques — Jack Perricone", note: "Cap. 1 (Beginning a Song): puntos de partida de una canción." },
    { title: "Composición de canciones (Coursera) — Pat Pattison, Berklee", note: "Curso en español, útil como material previo." },
  ],
};

export const TOPICS: Topic[] = [
  {
    number: 1,
    slug: "idea-concepto-hook",
    title: "Idea, concepto y hook",
    objective: "Que cada alumno pueda decir de qué trata su canción en una frase antes de escribirla.",
    lesson: ideaConceptoHook,
  },
  { number: 2, slug: "forma-y-estructura", title: "Forma y estructura", objective: "Que entiendan para qué sirve cada sección, no solo cómo se llama." },
  { number: 3, slug: "letra-imagen-punto-de-vista", title: "Letra: imagen, punto de vista y clichés", objective: "Pasar de declarar emociones a hacer que el oyente las vea." },
  { number: 4, slug: "rima-en-espanol", title: "Rima en español", objective: "Usar la rima como herramienta de énfasis, no como obligación." },
  { number: 5, slug: "prosodia-y-metrica-cantada", title: "Prosodia y métrica cantada", objective: "Que letra y música digan lo mismo, empezando por que el español suene natural al cantarse." },
  { number: 6, slug: "melodia", title: "Melodía", objective: "Escribir melodías memorables y cantables que sirvan a la letra." },
  { number: 7, slug: "armonia-y-ritmo", title: "Armonía y ritmo para compositores", objective: "Herramientas armónicas y rítmicas al servicio de la canción, sin teoría de más." },
  { number: 8, slug: "proceso-bloqueo-reescritura", title: "Proceso, bloqueo y reescritura", objective: "Que el alumno tenga un método de trabajo y entienda que el primer borrador no es la canción." },
  { number: 9, slug: "coescritura-y-taller", title: "Coescritura y crítica en taller", objective: "Preparar al grupo para trabajar en equipo y para dar retroalimentación útil." },
  { number: 10, slug: "demo", title: "Demo", objective: "Comunicar la canción sin esconderla detrás de la producción." },
  { number: 11, slug: "industria-derechos-splits-ia", title: "Industria: derechos, splits e IA", objective: "Que sepan qué es suyo, cómo se protege y cómo se reparte." },
];

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}
