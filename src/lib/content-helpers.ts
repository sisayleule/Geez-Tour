import { team } from '@/content/aboutPage';
import { destinations } from '@/content/destinations';
import { experiences } from '@/content/experiences';
import { faq } from '@/content/faq';
import { journalPosts } from '@/content/journal';
import { regions } from '@/content/regions';
import { reviews } from '@/content/reviews';
import { tours } from '@/content/tours';
import type {
  Destination,
  Experience,
  FaqItem,
  JournalPost,
  Region,
  Review,
  TeamMember,
  Tour,
  TourFilterOptions,
} from '@/types';

export function getAllTours(): readonly Tour[] {
  return tours;
}

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getFeaturedTours(): readonly Tour[] {
  return tours.filter((tour) => tour.featured);
}

export function getToursByDestination(
  destinationSlug: string
): readonly Tour[] {
  return tours.filter((tour) =>
    tour.destinationSlugs.includes(destinationSlug)
  );
}

export function filterTours(
  options: TourFilterOptions = {}
): readonly Tour[] {
  const { category, difficulty, maxDays, minDays } = options;

  return tours.filter((tour) => {
    if (category && tour.category !== category) {
      return false;
    }
    if (difficulty && tour.difficulty !== difficulty) {
      return false;
    }
    if (typeof minDays === 'number' && tour.durationDays < minDays) {
      return false;
    }
    if (typeof maxDays === 'number' && tour.durationDays > maxDays) {
      return false;
    }
    return true;
  });
}

export function getRelatedTours(
  slug: string,
  limit = 3
): readonly Tour[] {
  const current = getTourBySlug(slug);
  if (!current || limit <= 0) {
    return [];
  }

  const others = tours.filter((tour) => tour.slug !== slug);

  const scored = others.map((candidate) => {
    const sameCategory = candidate.category === current.category ? 1 : 0;
    const sharedDestinations = candidate.destinationSlugs.filter((destSlug) =>
      current.destinationSlugs.includes(destSlug)
    ).length;

    return {
      tour: candidate,
      sameCategory,
      sharedDestinations,
    };
  });

  scored.sort((a, b) => {
    if (b.sameCategory !== a.sameCategory) {
      return b.sameCategory - a.sameCategory;
    }
    if (b.sharedDestinations !== a.sharedDestinations) {
      return b.sharedDestinations - a.sharedDestinations;
    }
    return 0;
  });

  return scored.slice(0, limit).map((item) => item.tour);
}

export function getAllTourSlugs(): readonly string[] {
  return tours.map((tour) => tour.slug);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function getAllDestinations(): readonly Destination[] {
  return destinations;
}

export function getDestinationsByRegion(
  regionSlug: string
): readonly Destination[] {
  return destinations.filter(
    (destination) => destination.regionSlug === regionSlug
  );
}

export function getRegions(): readonly Region[] {
  return regions;
}

export function getExperiences(): readonly Experience[] {
  return experiences;
}

export function getFaq(): readonly FaqItem[] {
  return faq;
}

export function getReviews(): readonly Review[] {
  return reviews;
}

export function getTeam(): readonly TeamMember[] {
  return team;
}

export function getAllPosts(): readonly JournalPost[] {
  return [...journalPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getPostBySlug(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}

export function getAllPostSlugs(): readonly string[] {
  return journalPosts.map((post) => post.slug);
}

export function getRelatedPosts(
  slug: string,
  limit = 2
): readonly JournalPost[] {
  const current = getPostBySlug(slug);
  if (!current || limit <= 0) {
    return [];
  }

  const others = getAllPosts().filter((post) => post.slug !== slug);

  others.sort((a, b) => {
    const aSame = a.category === current.category ? 1 : 0;
    const bSame = b.category === current.category ? 1 : 0;
    return bSame - aSame;
  });

  return others.slice(0, limit);
}

export function getReadingTimeMinutes(post: JournalPost): number {
  const words = post.body.reduce((total, block) => {
    if (block.type === 'ul') {
      const listWords = block.items
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      return total + listWords;
    }
    const textWords = block.text.trim().split(/\s+/).filter(Boolean).length;
    return total + textWords;
  }, 0);

  return Math.max(1, Math.ceil(words / 200));
}
