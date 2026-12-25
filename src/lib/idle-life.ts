export type Personality = "balanced" | "ambitious" | "social";
export type Appearance = "warm" | "olive" | "cool";
export type StatName =
  | "energy"
  | "hunger"
  | "health"
  | "happiness"
  | "intelligence"
  | "strength"
  | "charisma"
  | "skill"
  | "reputation";

export type ActivityId =
  | "gig"
  | "work"
  | "sleep"
  | "rest"
  | "eat"
  | "train"
  | "study"
  | "socialize"
  | "shower"
  | "date";

export interface LifeStats {
  energy: number;
  hunger: number;
  health: number;
  happiness: number;
  intelligence: number;
  strength: number;
  charisma: number;
  skill: number;
  reputation: number;
}

export interface LifeLog {
  id: string;
  text: string;
  kind: "life" | "money" | "social" | "event" | "system";
  day: number;
}

export interface LifeState {
  version: 1;
  name: string;
  age: number;
  day: number;
  month: number;
  year: number;
  hour: number;
  minute: number;
  totalDays: number;
  money: number;
  totalEarned: number;
  stats: LifeStats;
  personality: Personality;
  appearance: Appearance;
  jobId: string | null;
  friendBond: number;
  hasPartner: boolean;
  homeLevel: 0 | 1 | 2;
  log: LifeLog[];
  savedAt: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary: number;
  description: string;
  requirements: Partial<Record<StatName, number>>;
  badge: string;
}

export interface ActionResult {
  state: LifeState;
  ok: boolean;
  message: string;
}

export const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export const JOBS: Job[] = [
  {
    id: "courier",
    title: "Repartidor",
    company: "Mensajería local",
    salary: 46,
    description: "Un comienzo sencillo para ganar experiencia y estabilidad.",
    requirements: { skill: 4, strength: 10 },
    badge: "Primer empleo",
  },
  {
    id: "shop",
    title: "Dependiente",
    company: "Tienda de barrio",
    salary: 66,
    description: "Trata con clientes, aprende y mejora tu carisma.",
    requirements: { skill: 14, charisma: 18 },
    badge: "Atención al cliente",
  },
  {
    id: "office",
    title: "Auxiliar de oficina",
    company: "Norte & Asociados",
    salary: 92,
    description: "Organiza tareas y empieza a construir una carrera.",
    requirements: { skill: 28, intelligence: 30 },
    badge: "Oficina",
  },
  {
    id: "developer",
    title: "Desarrollador junior",
    company: "Pixel North",
    salary: 148,
    description: "Convierte tus conocimientos en una profesión con futuro.",
    requirements: { skill: 48, intelligence: 48 },
    badge: "Tecnología",
  },
  {
    id: "manager",
    title: "Jefe de equipo",
    company: "Pixel North",
    salary: 230,
    description: "Lidera un equipo y hazte un nombre en tu sector.",
    requirements: { skill: 68, intelligence: 58, charisma: 45, reputation: 20 },
    badge: "Ascenso",
  },
];

const SAVE_KEY = "idle-guy-life-save-v1";
const MAX_OFFLINE_SECONDS = 12 * 60 * 60;
const GAME_MINUTES_PER_REAL_SECOND = 2;

const clamp = (value: number, min = 0, max = 100) =>
  Math.max(min, Math.min(max, value));

const makeLog = (
  text: string,
  kind: LifeLog["kind"] = "life",
  day = 1,
): LifeLog => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  text,
  kind,
  day,
});

const addLog = (
  state: LifeState,
  text: string,
  kind: LifeLog["kind"] = "life",
) => {
  state.log = [makeLog(text, kind, state.totalDays + 1), ...state.log].slice(0, 36);
};

const copyState = (state: LifeState): LifeState => ({
  ...state,
  stats: { ...state.stats },
  log: [...state.log],
});

export function createLife(
  name: string,
  personality: Personality,
  appearance: Appearance,
): LifeState {
  const stats: LifeStats = {
    energy: 88,
    hunger: 76,
    health: 96,
    happiness: 68,
    intelligence: 22,
    strength: 18,
    charisma: 20,
    skill: 0,
    reputation: 0,
  };

  if (personality === "ambitious") {
    stats.skill += 6;
    stats.intelligence += 3;
  } else if (personality === "social") {
    stats.charisma += 8;
    stats.happiness += 5;
  } else {
    stats.energy += 5;
    stats.health += 2;
  }

  const state: LifeState = {
    version: 1,
    name: name.trim().slice(0, 22) || "Alex",
    age: 18,
    day: 1,
    month: 0,
    year: 2026,
    hour: 8,
    minute: 0,
    totalDays: 0,
    money: 0,
    totalEarned: 0,
    stats,
    personality,
    appearance,
    jobId: null,
    friendBond: personality === "social" ? 22 : 12,
    hasPartner: false,
    homeLevel: 0,
    log: [],
    savedAt: Date.now(),
  };

  addLog(state, "Has empezado una nueva vida. Todo está por construir.", "system");
  addLog(state, "Tu familia te deja quedarte en una habitación mientras encuentras trabajo.", "life");
  return state;
}

export function loadLife(): { state: LifeState | null; offlineSeconds: number } {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { state: null, offlineSeconds: 0 };

    const parsed = JSON.parse(raw) as Partial<LifeState>;
    if (parsed.version !== 1 || !parsed.stats || !parsed.name) {
      return { state: null, offlineSeconds: 0 };
    }

    const fallback = createLife(
      String(parsed.name),
      (parsed.personality as Personality) || "balanced",
      (parsed.appearance as Appearance) || "warm",
    );
    const state: LifeState = {
      ...fallback,
      ...parsed,
      stats: { ...fallback.stats, ...parsed.stats },
      log: Array.isArray(parsed.log) ? parsed.log.slice(0, 36) : fallback.log,
      jobId: typeof parsed.jobId === "string" ? parsed.jobId : null,
      homeLevel: parsed.homeLevel === 1 || parsed.homeLevel === 2 ? parsed.homeLevel : 0,
      hasPartner: Boolean(parsed.hasPartner),
    } as LifeState;

    const secondsAway = Math.max(
      0,
      Math.min((Date.now() - (Number(parsed.savedAt) || Date.now())) / 1000, MAX_OFFLINE_SECONDS),
    );
    const progressed = advanceLife(state, secondsAway);
    progressed.savedAt = Date.now();

    if (secondsAway > 90) {
      const minutesAway = Math.round(secondsAway / 60);
      addLog(
        progressed,
        `Mientras no estabas, tu vida avanzó ${minutesAway} minutos y el mundo siguió girando.`,
        "system",
      );
    }

    return { state: progressed, offlineSeconds: secondsAway };
  } catch {
    return { state: null, offlineSeconds: 0 };
  }
}

export function saveLife(state: LifeState): void {
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({ ...state, savedAt: Date.now() }),
    );
  } catch {
    // The game remains playable in memory if local storage is unavailable.
  }
}

function advanceOneDay(state: LifeState): void {
  state.totalDays += 1;
  state.day += 1;

  if (state.day > 30) {
    state.day = 1;
    state.month += 1;

    if (state.month > 11) {
      state.month = 0;
      state.year += 1;
      state.age += 1;
      addLog(state, `Hoy cumples ${state.age} años. Un año más de experiencias.`, "event");
    }

    if (state.homeLevel === 1) {
      const rent = 90;
      const paid = Math.min(state.money, rent);
      state.money -= paid;
      if (paid < rent) {
        addLog(state, "No has podido cubrir todo el alquiler del estudio. Tendrás que ponerte al día.", "event");
        state.stats.happiness = clamp(state.stats.happiness - 5);
      } else {
        addLog(state, "Has pagado el alquiler mensual de tu estudio.", "money");
      }
    }
  }

  if (state.jobId) {
    const job = JOBS.find((item) => item.id === state.jobId);
    if (job) {
      state.money += job.salary;
      state.totalEarned += job.salary;
      if (state.totalDays % 7 === 0) {
        addLog(state, `Tu trabajo te ha generado ingresos. Has cobrado ${formatMoney(job.salary * 7)} esta semana.`, "money");
      }
    }
  }

  state.friendBond = clamp(state.friendBond - 0.08);
  state.stats.happiness = clamp(state.stats.happiness - 0.12);

  if (Math.random() < 0.055) triggerRandomEvent(state);
}

function triggerRandomEvent(state: LifeState): void {
  const roll = Math.random();

  if (roll < 0.34) {
    state.stats.hunger = clamp(state.stats.hunger + 16);
    state.stats.happiness = clamp(state.stats.happiness + 4);
    addLog(state, "Tu madre ha preparado comida de más y te ha guardado un plato.", "event");
  } else if (roll < 0.68) {
    state.stats.happiness = clamp(state.stats.happiness + 7);
    state.friendBond = clamp(state.friendBond + 4);
    addLog(state, "Lucas te ha enviado un mensaje. Hablar un rato te ha levantado el ánimo.", "social");
  } else if (state.money >= 10) {
    state.money -= 10;
    addLog(state, "Has tenido un pequeño gasto imprevisto de 10 $.", "event");
  } else {
    state.stats.happiness = clamp(state.stats.happiness + 3);
    addLog(state, "Has encontrado una oferta interesante para tu futuro. Te has motivado.", "event");
  }
}

export function advanceByMinutes(source: LifeState, minutes: number): LifeState {
  const state = copyState(source);
  let remaining = Math.max(0, Math.floor(minutes));

  while (remaining > 0) {
    const step = Math.min(remaining, 60 - state.minute);
    const hours = step / 60;

    state.minute += step;
    state.stats.energy = clamp(state.stats.energy - 0.72 * hours);
    state.stats.hunger = clamp(state.stats.hunger - 1.08 * hours);
    state.stats.happiness = clamp(state.stats.happiness - 0.15 * hours);

    if (state.stats.hunger < 13) state.stats.health = clamp(state.stats.health - 0.58 * hours);
    if (state.stats.energy < 10) state.stats.health = clamp(state.stats.health - 0.4 * hours);
    if (state.stats.hunger > 50 && state.stats.energy > 40) {
      state.stats.health = clamp(state.stats.health + 0.06 * hours);
    }

    remaining -= step;

    if (state.minute >= 60) {
      state.minute = 0;
      state.hour += 1;

      if (state.hour >= 24) {
        state.hour = 0;
        advanceOneDay(state);
      }
    }
  }

  state.savedAt = Date.now();
  return state;
}

export function advanceLife(source: LifeState, realSeconds: number): LifeState {
  if (!Number.isFinite(realSeconds) || realSeconds <= 0) return source;
  const minutes = Math.floor(
    Math.min(realSeconds, MAX_OFFLINE_SECONDS) * GAME_MINUTES_PER_REAL_SECOND,
  );
  return minutes > 0 ? advanceByMinutes(source, minutes) : source;
}

export function performActivity(source: LifeState, activity: ActivityId): ActionResult {
  const state = copyState(source);
  const stats = state.stats;

  const finish = (durationHours: number, text: string, kind: LifeLog["kind"] = "life") => {
    const progressed = advanceByMinutes(state, Math.round(durationHours * 60));
    addLog(progressed, text, kind);
    return { state: progressed, ok: true, message: text };
  };

  switch (activity) {
    case "gig": {
      const hours = 4;
      const earned = 26;
      state.money += earned;
      state.totalEarned += earned;
      stats.energy = clamp(stats.energy - 16);
      stats.hunger = clamp(stats.hunger - 11);
      stats.skill = clamp(stats.skill + 2);
      stats.reputation = clamp(stats.reputation + 1);
      return finish(hours, `Has hecho una chapuza de cuatro horas y has ganado ${formatMoney(earned)}.`, "money");
    }
    case "work": {
      if (!state.jobId) return { state, ok: false, message: "Todavía no tienes un empleo. Busca una oportunidad primero." };
      const job = JOBS.find((item) => item.id === state.jobId);
      if (!job) return { state, ok: false, message: "No se ha encontrado tu puesto de trabajo." };
      const earned = Math.round(job.salary * 0.35);
      state.money += earned;
      state.totalEarned += earned;
      stats.energy = clamp(stats.energy - 22);
      stats.hunger = clamp(stats.hunger - 17);
      stats.skill = clamp(stats.skill + 3);
      stats.reputation = clamp(stats.reputation + 2);
      return finish(6, `Has completado un turno en ${job.company} y has ganado ${formatMoney(earned)} extra.`, "money");
    }
    case "sleep":
      return finish(8, "Has dormido ocho horas. Te has levantado con fuerzas renovadas.");
    case "rest":
      return finish(3, "Has dedicado un rato a descansar y desconectar.");
    case "eat":
      if (state.money < 7) return { state, ok: false, message: "No tienes suficiente dinero. Haz una chapuza para comprar algo de comer." };
      state.money -= 7;
      stats.hunger = clamp(stats.hunger + 43);
      stats.energy = clamp(stats.energy + 4);
      stats.happiness = clamp(stats.happiness + 2);
      return finish(0.5, "Has comprado algo de comer por 7 $.", "money");
    case "train":
      stats.energy = clamp(stats.energy - 16);
      stats.hunger = clamp(stats.hunger - 9);
      stats.strength = clamp(stats.strength + 5);
      stats.health = clamp(stats.health + 2);
      stats.happiness = clamp(stats.happiness + 3);
      return finish(1.5, "Has entrenado un rato. Tu condición física está mejorando.");
    case "study":
      stats.energy = clamp(stats.energy - 18);
      stats.hunger = clamp(stats.hunger - 8);
      stats.intelligence = clamp(stats.intelligence + 4);
      stats.skill = clamp(stats.skill + 3);
      return finish(2.5, "Has estudiado y aprendido algo nuevo. Cada día sabes un poco más.");
    case "socialize":
      stats.energy = clamp(stats.energy - 9);
      stats.hunger = clamp(stats.hunger - 5);
      stats.happiness = clamp(stats.happiness + 12);
      stats.charisma = clamp(stats.charisma + 3);
      state.friendBond = clamp(state.friendBond + 13);
      return finish(1.5, "Has quedado con Lucas. La amistad entre vosotros se está haciendo más fuerte.", "social");
    case "shower":
      stats.energy = clamp(stats.energy - 1);
      stats.happiness = clamp(stats.happiness + 4);
      stats.reputation = clamp(stats.reputation + 1);
      return finish(0.5, "Una ducha rápida te ha despejado y te ha hecho sentir mejor.");
    case "date":
      if (state.friendBond < 75 && !state.hasPartner) {
        return { state, ok: false, message: "Primero necesitas estrechar más la amistad con Lucas." };
      }
      if (state.money < 18) return { state, ok: false, message: "Necesitas 18 $ para organizar una cita." };
      state.money -= 18;
      state.hasPartner = true;
      state.friendBond = clamp(state.friendBond + 9);
      stats.happiness = clamp(stats.happiness + 18);
      stats.charisma = clamp(stats.charisma + 2);
      return finish(2, state.hasPartner ? "Habéis pasado una tarde especial. Tu relación ha dado un paso adelante." : "Has invitado a Lucas a salir.", "social");
    default:
      return { state, ok: false, message: "Esa actividad todavía no está disponible." };
  }
}

export function applyForJob(source: LifeState, jobId: string): ActionResult {
  const state = copyState(source);
  const job = JOBS.find((item) => item.id === jobId);
  if (!job) return { state, ok: false, message: "Ese empleo no existe." };
  if (state.jobId === job.id) return { state, ok: false, message: "Ya trabajas en ese puesto." };

  const missing = Object.entries(job.requirements).filter(([key, value]) => {
    return state.stats[key as StatName] < (value ?? 0);
  });

  if (missing.length > 0) {
    return {
      state,
      ok: false,
      message: "Aún no cumples los requisitos. Mejora tus habilidades y vuelve a intentarlo.",
    };
  }

  state.jobId = job.id;
  addLog(state, `¡Te han contratado como ${job.title} en ${job.company}! Cobrarás ${formatMoney(job.salary)} por día de juego.`, "money");
  return { state, ok: true, message: `Nuevo empleo: ${job.title}` };
}

export function upgradeHome(source: LifeState): ActionResult {
  const state = copyState(source);

  if (state.homeLevel === 0) {
    if (state.money < 250) return { state, ok: false, message: "Necesitas 250 $ para pagar la fianza y mudarte a un estudio." };
    state.money -= 250;
    state.homeLevel = 1;
    state.stats.happiness = clamp(state.stats.happiness + 8);
    addLog(state, "Te has mudado a tu primer estudio. Ahora tienes un espacio propio; recuerda pagar el alquiler mensual.", "life");
    return { state, ok: true, message: "¡Ya tienes tu propio estudio!" };
  }

  if (state.homeLevel === 1) {
    if (state.money < 4000) return { state, ok: false, message: "Necesitas 4.000 $ para dar la entrada de tu propio piso." };
    state.money -= 4000;
    state.homeLevel = 2;
    state.stats.happiness = clamp(state.stats.happiness + 12);
    addLog(state, "Has comprado tu primer piso. Ya no tienes que pagar alquiler.", "life");
    return { state, ok: true, message: "¡Has comprado tu primer piso!" };
  }

  return { state, ok: false, message: "Ya tienes una vivienda propia." };
}

export function getJob(jobId: string | null): Job | undefined {
  return JOBS.find((job) => job.id === jobId);
}

export function getHomeName(level: LifeState["homeLevel"]): string {
  if (level === 2) return "Piso propio";
  if (level === 1) return "Estudio alquilado";
  return "Habitación en casa de tus padres";
}

export function getPersonalityName(personality: Personality): string {
  if (personality === "ambitious") return "Ambicioso";
  if (personality === "social") return "Sociable";
  return "Tranquilo";
}

export function getMood(happiness: number): string {
  if (happiness >= 82) return "Radiante";
  if (happiness >= 62) return "De buen ánimo";
  if (happiness >= 42) return "Normal";
  if (happiness >= 22) return "Desanimado";
  return "Muy bajo de ánimo";
}

export function getAchievementProgress(state: LifeState) {
  return [
    { id: "first-cash", title: "Primeros ingresos", description: "Gana tu primer dinero", done: state.totalEarned > 0 },
    { id: "first-job", title: "Vida laboral", description: "Consigue tu primer empleo", done: state.jobId !== null },
    { id: "friend", title: "Una buena amistad", description: "Llega a 50 puntos de amistad", done: state.friendBond >= 50 },
    { id: "skill", title: "Aprendiz constante", description: "Alcanza 25 puntos de habilidad laboral", done: state.stats.skill >= 25 },
    { id: "savings", title: "Ahorrador", description: "Guarda 500 $", done: state.money >= 500 },
    { id: "home", title: "Independencia", description: "Consigue una vivienda propia", done: state.homeLevel === 2 },
  ];
}

export function formatMoney(value: number): string {
  return `${Math.round(value).toLocaleString("es-ES")} $`;
}

export function formatClock(hour: number, minute: number): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function formatLifeDate(state: LifeState): string {
  return `${state.day} de ${MONTHS[state.month]} de ${state.year}`;
}
