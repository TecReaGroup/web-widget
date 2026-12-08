import type { ComponentType } from 'react';

export type ShowcaseCategory = 'widget' | 'page' | 'interaction';

export const SHOWCASE_CATEGORY_ORDER: readonly ShowcaseCategory[] = ['widget', 'page', 'interaction'];

export const SHOWCASE_CATEGORY_LABEL: Record<ShowcaseCategory, string> = {
  widget: '组件',
  page: '页面',
  interaction: '交互动效',
};

/** One gallery entry: a live demo plus the library files it is built from. */
export interface Showcase {
  /** Unique across all categories; it is the URL hash. */
  slug: string;
  name: string;
  category: ShowcaseCategory;
  summary: string;
  /** Library files under `src/`, first one is the main source, e.g. `shared/ui/button.tsx`. */
  sourcePaths: readonly string[];
  Demo: ComponentType;
}
