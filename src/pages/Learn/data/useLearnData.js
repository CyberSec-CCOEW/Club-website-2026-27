/**
 * Isolated Learn data layer (static/mock implementation).
 *
 * Expected backend endpoints & response shapes when wired to a live API:
 *
 * 1. GET /api/learn/modules?stage=<1|2|3> (stage query param is optional)
 *    Response: Array<Module> sorted by `order` ascending
 *    Module shape:
 *      {
 *        slug: string,
 *        order: number,
 *        title: string,
 *        summary: string,
 *        level: 'Beginner' | 'Intermediate' | 'Beginner to Intermediate',
 *        stage: 1 | 2 | 3,
 *        stageName: string,
 *        topics: string[],
 *        video: {
 *          title: string,
 *          channel: string,
 *          youtubeId: string,
 *          url: string,
 *          durationLabel: string,
 *          durationHours: number
 *        },
 *        note?: string,
 *        safetyNote?: string,
 *        pathSlugs: string[]
 *      }
 *
 * 2. GET /api/learn/modules/:slug
 *    Response: Module & {
 *      prev: { slug: string, title: string } | null,
 *      next: { slug: string, title: string } | null,
 *      relatedPaths: Array<{ slug: string, title: string }>
 *    }
 *    404: { message: string }
 *
 * 3. GET /api/learn/paths
 *    Response: Array<Path & { moduleCount: number }> sorted by `order` ascending
 *    Path shape:
 *      {
 *        slug: string,
 *        order: number,
 *        title: string,
 *        icon: 'shield' | 'network' | 'globe' | 'terminal' | 'radar' | 'key',
 *        level: 'Beginner' | 'Intermediate' | 'Beginner to Intermediate',
 *        description: string,
 *        recommended?: boolean,
 *        moduleSlugs: string[],
 *        whoIsItFor: string,
 *        outcomes: string[],
 *        prerequisites: string,
 *        skills: string[],
 *        careers: string[],
 *        notes?: string,
 *        safetyNote?: string
 *      }
 *
 * 4. GET /api/learn/paths/:slug
 *    Response: Path & {
 *      modules: Array<Module> (ordered by path.moduleSlugs),
 *      moduleCount: number,
 *      totalHours: number
 *    }
 *    404: { message: string }
 *
 * 5. Roadmap data (currently static in ./roadmap.js):
 *    If moved to the backend later (e.g. GET /api/learn/roadmap):
 *      {
 *        roadmapStages: Array<{
 *          number: number,
 *          title: string,
 *          time: string,
 *          learn: string,
 *          modules: Array<[string, string]> // [title, slug]
 *        }>,
 *        specialisations: Array<{ icon: string, name: string, team: string }>
 *      }
 *
 * 6. Health check & future progress (optional):
 *    - GET /api/health -> { status: 'ok' }
 *    - TabBar currently shows a static `0 / 6` placeholder for future learner progress tracking.
 */

import moduleData from './modules.json';
import pathData from './paths.json';

const orderedModules = [...moduleData].sort((a, b) => a.order - b.order);
const orderedPaths = [...pathData].sort((a, b) => a.order - b.order);

export function useLearnList(kind, stage) {
  const source = kind === 'paths'
    ? orderedPaths.map((path) => ({ ...path, moduleCount: path.moduleSlugs.length }))
    : orderedModules;
  const data = kind === 'modules' && stage
    ? source.filter((module) => module.stage === Number(stage))
    : source;
  return { data, loading: false, error: '', retry: () => {} };
}

export function useLearnItem(kind, slug) {
  if (!slug) return { data: null, loading: false, error: '', retry: () => {} };

  if (kind === 'paths') {
    const path = orderedPaths.find((item) => item.slug === slug);
    if (!path) return { data: null, loading: false, error: 'not-found', retry: () => {} };
    const modules = path.moduleSlugs
      .map((moduleSlug) => orderedModules.find((module) => module.slug === moduleSlug))
      .filter(Boolean);
    const totalHours = Math.round(modules.reduce((sum, module) => sum + (module.video?.durationHours || 0), 0) * 10) / 10;
    return { data: { ...path, modules, moduleCount: modules.length, totalHours }, loading: false, error: '', retry: () => {} };
  }

  const index = orderedModules.findIndex((module) => module.slug === slug);
  if (index < 0) return { data: null, loading: false, error: 'not-found', retry: () => {} };
  const module = orderedModules[index];
  const relatedPaths = orderedPaths
    .filter((path) => module.pathSlugs.includes(path.slug))
    .map(({ slug: pathSlug, title }) => ({ slug: pathSlug, title }));
  const summary = (item) => (item ? { slug: item.slug, title: item.title } : null);
  return {
    data: { ...module, prev: summary(orderedModules[index - 1]), next: summary(orderedModules[index + 1]), relatedPaths },
    loading: false,
    error: '',
    retry: () => {}
  };
}
