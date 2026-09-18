'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import type {
  Branding,
  Company,
  ContentLibrary,
  SectionData,
  SectionInstance,
  SiteData,
  Seo,
} from '@/site/types';
import { swapSectionComponent } from '@/site/registry/sections';
import type { Project, ProjectStatus } from '@/types/project';
import { patchProject } from '@/lib/projects/client';
import { slugify } from '@/lib/utils';

export type SaveState = 'idle' | 'dirty' | 'saving' | 'saved' | 'error';

export interface BuilderMeta {
  name: string;
  /** Rascunho digitado; o servidor normaliza ao salvar. */
  slug: string;
  status: ProjectStatus;
  favorite: boolean;
}

const HISTORY_LIMIT = 50;
const AUTOSAVE_MS = 900;
const RETRY_MS = 5000;

/* ------------------------------------------------------------------ */
/* Reducer — puro, sem efeitos colaterais                              */
/* ------------------------------------------------------------------ */

interface State {
  site: SiteData;
  meta: BuilderMeta;
  past: SiteData[];
  future: SiteData[];
  /** Incrementa a cada alteração que precisa ser salva. */
  version: number;
}

type Action =
  | { type: 'commit'; update: (site: SiteData) => SiteData }
  | { type: 'meta'; patch: Partial<BuilderMeta> }
  | { type: 'syncSlug'; slug: string }
  | { type: 'undo' }
  | { type: 'redo' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'commit': {
      const next = action.update(state.site);
      if (next === state.site) return state;
      return {
        ...state,
        site: next,
        past: [...state.past, state.site].slice(-HISTORY_LIMIT),
        future: [],
        version: state.version + 1,
      };
    }
    case 'meta':
      return { ...state, meta: { ...state.meta, ...action.patch }, version: state.version + 1 };
    case 'syncSlug':
      // Vem do servidor: não gera novo salvamento.
      return { ...state, meta: { ...state.meta, slug: action.slug } };
    case 'undo': {
      if (!state.past.length) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        site: previous,
        past: state.past.slice(0, -1),
        future: [state.site, ...state.future].slice(0, HISTORY_LIMIT),
        version: state.version + 1,
      };
    }
    case 'redo': {
      if (!state.future.length) return state;
      const [next, ...rest] = state.future;
      return {
        ...state,
        site: next,
        past: [...state.past, state.site].slice(-HISTORY_LIMIT),
        future: rest,
        version: state.version + 1,
      };
    }
    default:
      return state;
  }
}

/* ------------------------------------------------------------------ */
/* Hook                                                                */
/* ------------------------------------------------------------------ */

/**
 * Estado central do builder.
 *
 * Toda alteração passa pelo reducer (o que dá undo/redo e, no futuro,
 * histórico de versões). O salvamento automático é um efeito separado que
 * observa `version` — assim nenhuma função de estado dispara I/O.
 */
export function useBuilder(initial: Project) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    site: initial.site,
    meta: {
      name: initial.name,
      slug: initial.slug,
      status: initial.status,
      favorite: initial.favorite,
    },
    past: [],
    future: [],
    version: 0,
  }));

  const [saveState, setSaveState] = useState<SaveState>('idle');
  /** Slug efetivamente gravado — usado nos links públicos. */
  const [savedSlug, setSavedSlug] = useState(initial.slug);

  const latest = useRef(state);
  useLayoutEffect(() => {
    latest.current = state;
  }, [state]);
  const savedVersion = useRef(0);
  const inFlight = useRef<Promise<void> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Permite que o salvamento se reagende sem se referenciar antes de existir. */
  const flushRef = useRef<() => Promise<void>>(async () => {});

  const flush = useCallback(async (): Promise<void> => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    // Um salvamento por vez; o próximo sai com o estado mais novo.
    if (inFlight.current) await inFlight.current;

    const snapshot = latest.current;
    if (snapshot.version === savedVersion.current) return;

    const run = (async () => {
      setSaveState('saving');
      try {
        const saved = await patchProject(initial.id, {
          site: snapshot.site,
          name: snapshot.meta.name,
          slug: snapshot.meta.slug,
          status: snapshot.meta.status,
          favorite: snapshot.meta.favorite,
        });
        savedVersion.current = Math.max(savedVersion.current, snapshot.version);
        setSavedSlug(saved.slug);
        // Só corrige o campo se o servidor mudou o slug (ex: já existia).
        if (slugify(latest.current.meta.slug) !== saved.slug) {
          dispatch({ type: 'syncSlug', slug: saved.slug });
        }
        setSaveState(latest.current.version === savedVersion.current ? 'saved' : 'dirty');
      } catch {
        setSaveState('error');
        timer.current = setTimeout(() => void flushRef.current(), RETRY_MS);
      }
    })();

    inFlight.current = run;
    await run;
    inFlight.current = null;

    if (latest.current.version !== savedVersion.current && !timer.current) {
      timer.current = setTimeout(() => void flushRef.current(), AUTOSAVE_MS);
    }
  }, [initial.id]);

  useLayoutEffect(() => {
    flushRef.current = flush;
  }, [flush]);

  // Salvamento automático com debounce.
  useEffect(() => {
    if (state.version === 0 || state.version === savedVersion.current) return;
    setSaveState((current) => (current === 'saving' ? current : 'dirty'));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), AUTOSAVE_MS);
  }, [state.version, flush]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  // Ctrl+Z / Ctrl+Shift+Z fora de campos de texto.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'z') return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      event.preventDefault();
      dispatch({ type: event.shiftKey ? 'redo' : 'undo' });
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Avisa antes de fechar com alterações não gravadas.
  useEffect(() => {
    function onBeforeUnload(event: BeforeUnloadEvent) {
      if (latest.current.version !== savedVersion.current) event.preventDefault();
    }
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, []);

  const actions = useMemo(() => {
    const commit = (update: (site: SiteData) => SiteData) => dispatch({ type: 'commit', update });
    return {
      setCompany: (patch: Partial<Company>) =>
        commit((s) => ({ ...s, company: { ...s.company, ...patch } })),

      setBranding: (patch: Partial<Branding>) =>
        commit((s) => ({ ...s, branding: { ...s.branding, ...patch } })),

      setSeo: (patch: Partial<Seo>) => commit((s) => ({ ...s, seo: { ...s.seo, ...patch } })),

      setContent: <K extends keyof ContentLibrary>(key: K, value: ContentLibrary[K]) =>
        commit((s) => ({ ...s, content: { ...s.content, [key]: value } })),

      setSectionData: (sectionId: string, data: SectionData) =>
        commit((s) => ({
          ...s,
          sections: s.sections.map((section) =>
            section.id === sectionId ? { ...section, data } : section,
          ),
        })),

      toggleSection: (sectionId: string) =>
        commit((s) => ({
          ...s,
          sections: s.sections.map((section) =>
            section.id === sectionId ? { ...section, enabled: !section.enabled } : section,
          ),
        })),

      removeSection: (sectionId: string) =>
        commit((s) => ({ ...s, sections: s.sections.filter((x) => x.id !== sectionId) })),

      addSection: (instance: SectionInstance, index?: number) =>
        commit((s) => {
          const sections = [...s.sections];
          sections.splice(index ?? sections.length, 0, instance);
          return { ...s, sections };
        }),

      moveSection: (from: number, to: number) =>
        commit((s) => {
          if (from === to || from < 0 || to < 0) return s;
          if (from >= s.sections.length || to >= s.sections.length) return s;
          const sections = [...s.sections];
          const [moved] = sections.splice(from, 1);
          sections.splice(to, 0, moved);
          return { ...s, sections };
        }),

      swapSection: (sectionId: string, componentId: string) =>
        commit((s) => ({
          ...s,
          sections: s.sections.map((section) =>
            section.id === sectionId ? swapSectionComponent(section, componentId) : section,
          ),
        })),

      replaceSite: (next: SiteData) => commit(() => next),

      updateMeta: (patch: Partial<BuilderMeta>) => dispatch({ type: 'meta', patch }),
      undo: () => dispatch({ type: 'undo' }),
      redo: () => dispatch({ type: 'redo' }),
    };
  }, []);

  return {
    projectId: initial.id,
    site: state.site,
    meta: state.meta,
    savedSlug,
    saveState,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    saveNow: flush,
    ...actions,
  };
}

export type BuilderApi = ReturnType<typeof useBuilder>;
