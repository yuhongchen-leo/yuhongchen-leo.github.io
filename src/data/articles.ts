import { TIER1_ARTICLES } from './articles-tier1';
import { TIER2_ARTICLES } from './articles-tier2';

export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  label?: string;
  caption: string;
  contain?: boolean;
  aspect?: 'portrait' | 'wide';
}

export interface MediaGroup {
  layout: 'single' | 'pair' | 'trio';
  items: MediaItem[];
  groupCaption?: string;
}

export interface ArticleTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleCallout {
  title: string;
  body: string;
  tone?: 'teal' | 'warm';
}

export interface ArticleChapter {
  id: string;
  kicker?: string;
  heading: string;
  paragraphs: string[];
  callout?: ArticleCallout;
  bullets?: { lead: string; text: string }[];
  media?: MediaGroup[];
  table?: ArticleTable;
}

export interface PipelineStep {
  tag: string;
  name: string;
  detail: string;
  accent?: boolean;
}

export interface PipelineFlow {
  title: string;
  subtitle: string;
  steps: PipelineStep[];
}

export interface ProjectArticle {
  subtitle: string;
  tldr: string;
  scopeNote?: string;
  heroMedia?: {
    type: 'video' | 'image';
    src: string;
    poster?: string;
    caption: string;
    contain?: boolean;
  };
  pipelineFlow?: PipelineFlow;
  chapters: ArticleChapter[];
}

export const ARTICLES: Record<string, ProjectArticle> = {
  ...TIER1_ARTICLES,
  ...TIER2_ARTICLES,
};
