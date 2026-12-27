// Every project is a card. The suit says what kind of project it is; the rank is its
// place within that suit (A first), following each project's `order`. Research projects
// are the jokers: their outcome is still open.
import type { Project, ProjectKind } from '../data/types';
import { allProjects } from './projects';

export type SuitName = 'spade' | 'heart' | 'club' | 'diamond' | 'joker';

export const suitOf: Record<ProjectKind, SuitName> = {
  work: 'spade',
  personal: 'heart',
  course: 'club',
  hackathon: 'diamond',
  research: 'joker',
};

export const kindLabel: Record<ProjectKind, string> = {
  work: 'Work',
  personal: 'Personal',
  course: 'Coursework',
  hackathon: 'Hackathon',
  research: 'Research',
};

export const kinds = Object.keys(suitOf) as ProjectKind[];
export const byKind = (kind: ProjectKind) => allProjects.filter((p) => p.kind === kind);

const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

/** "A", "2"… or null for a joker. */
export function rankOf(p: Project): string | null {
  if (p.kind === 'research') return null;
  return ranks[byKind(p.kind).findIndex((q) => q.slug === p.slug)] ?? '10';
}
