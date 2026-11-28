export const PROGRESS_STORAGE_KEY = 'html-student:progress';
export const PROGRESS_EVENT = 'html-student:progress-changed';

export interface StudyProgress {
  lastLesson: string | null;
  lastLessonTitle: string | null;
  lastHeadingId: string | null;
  lastHeadingTitle: string | null;
  completedLessons: string[];
  updatedAt: string;
}

export function createEmptyProgress(): StudyProgress {
  return {
    lastLesson: null,
    lastLessonTitle: null,
    lastHeadingId: null,
    lastHeadingTitle: null,
    completedLessons: [],
    updatedAt: '',
  };
}

function asNullableString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

export function normalizeProgress(raw: unknown): StudyProgress | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const data = raw as Record<string, unknown>;
  const completedRaw = Array.isArray(data.completedLessons) ? data.completedLessons : [];
  const completedLessons = Array.from(
    new Set(
      completedRaw.filter((item): item is string => typeof item === 'string' && item.trim() !== ''),
    ),
  );

  return {
    lastLesson: asNullableString(data.lastLesson),
    lastLessonTitle: asNullableString(data.lastLessonTitle),
    lastHeadingId: asNullableString(data.lastHeadingId),
    lastHeadingTitle: asNullableString(data.lastHeadingTitle),
    completedLessons,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
  };
}

export function loadProgress(): StudyProgress {
  try {
    const stored = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!stored) return createEmptyProgress();
    const parsed = JSON.parse(stored);
    return normalizeProgress(parsed) ?? createEmptyProgress();
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(next: StudyProgress): StudyProgress {
  const stamped: StudyProgress = {
    ...next,
    completedLessons: Array.from(new Set(next.completedLessons)),
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(stamped));
  } catch {
    // Armazenamento indisponível ou bloqueado; mantém estado apenas em memória.
  }

  window.dispatchEvent(new CustomEvent<StudyProgress>(PROGRESS_EVENT, { detail: stamped }));
  return stamped;
}

export function recordLessonVisit(slug: string, title: string): StudyProgress {
  const current = loadProgress();
  const sameLesson = current.lastLesson === slug;

  return saveProgress({
    ...current,
    lastLesson: slug,
    lastLessonTitle: title,
    lastHeadingId: sameLesson ? current.lastHeadingId : null,
    lastHeadingTitle: sameLesson ? current.lastHeadingTitle : null,
  });
}

export function recordHeading(
  slug: string,
  title: string,
  headingId: string,
  headingTitle: string,
): StudyProgress {
  const current = loadProgress();
  if (current.lastLesson === slug && current.lastHeadingId === headingId) {
    return current;
  }

  return saveProgress({
    ...current,
    lastLesson: slug,
    lastLessonTitle: title,
    lastHeadingId: headingId,
    lastHeadingTitle: headingTitle,
  });
}

export function toggleLessonCompleted(slug: string): {
  progress: StudyProgress;
  completed: boolean;
} {
  const current = loadProgress();
  const exists = current.completedLessons.includes(slug);
  const completedLessons = exists
    ? current.completedLessons.filter((item) => item !== slug)
    : [...current.completedLessons, slug];

  const progress = saveProgress({
    ...current,
    completedLessons,
  });

  return { progress, completed: !exists };
}

export function exportProgressJson(): string {
  return JSON.stringify(loadProgress(), null, 2);
}

export function importProgressJson(
  rawText: string,
  validSlugs?: string[],
): { ok: true; progress: StudyProgress } | { ok: false; error: string } {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { ok: false, error: 'Cole um JSON de progresso antes de restaurar.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: false, error: 'JSON inválido. Verifique chaves, aspas e vírgulas.' };
  }

  const normalized = normalizeProgress(parsed);
  if (!normalized) {
    return { ok: false, error: 'Estrutura inválida. O backup deve ser um objeto JSON.' };
  }

  if (validSlugs && validSlugs.length > 0) {
    const allowed = new Set(validSlugs);
    normalized.completedLessons = normalized.completedLessons.filter((slug) => allowed.has(slug));
    if (normalized.lastLesson && !allowed.has(normalized.lastLesson)) {
      normalized.lastLesson = null;
      normalized.lastLessonTitle = null;
      normalized.lastHeadingId = null;
      normalized.lastHeadingTitle = null;
    }
  }

  const saved = saveProgress(normalized);
  return { ok: true, progress: saved };
}

export function formatCompletedCount(completed: number, total: number): string {
  return completed === 1 ? `1/${total} concluída` : `${completed}/${total} concluídas`;
}
