import type { ComponentType } from 'react';
import { compareInstantsDescending } from '@site/src/utils/dateTime';

export interface MomentImage {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
}

export interface MomentLink {
  label: string;
  url: string;
}

export interface MomentItem {
  id: string;
  date: string;
  calendarDate: boolean;
  title?: string;
  location?: string;
  images: MomentImage[];
  links: MomentLink[];
  Content: ComponentType;
}

type MomentModule = {
  default: ComponentType;
  frontMatter: {
    date?: string | Date;
    title?: string;
    location?: string;
    images?: (string | MomentImage)[];
    links?: MomentLink[];
  };
};

type MomentContext = {
  keys(): string[];
  (key: string): MomentModule;
};

declare const require: {
  context(directory: string, recursive: boolean, pattern: RegExp): MomentContext;
};

const momentFiles = require.context('@site/moments', false, /\.md$/);
const calendarDatePattern = /^\d{4}-\d{2}-\d{2}$/;
const momentFilePattern = /^\.\/\d{4}-\d{2}-\d{2}(?:-\d{2}-\d{2}-\d{2})?(?:-\d+)?\.md$/;

function normalizeMomentDate(value: string | Date | undefined): {
  date: string;
  calendarDate: boolean;
} {
  const date = value instanceof Date ? value.toISOString() : value;
  if (!date) throw new Error('Moment files require a date in front matter.');

  if (calendarDatePattern.test(date)) {
    return { date, calendarDate: true };
  }

  if (!/(?:Z|[+-]\d{2}:\d{2})$/i.test(date)) {
    throw new Error(`Moment date must include a timezone offset: ${date}`);
  }

  return { date, calendarDate: false };
}

function normalizeImages(images: MomentModule['frontMatter']['images'] = []): MomentImage[] {
  return images.map((image) => {
    const normalized = typeof image === 'string' ? { src: image } : image;
    if (!normalized.src.startsWith('/img/moments/')) {
      throw new Error(`Moment images must use a local /img/moments/ path: ${normalized.src}`);
    }
    return normalized;
  });
}

function compareMomentDates(a: MomentItem, b: MomentItem): number {
  const aDate = a.calendarDate ? `${a.date}T00:00:00+08:00` : a.date;
  const bDate = b.calendarDate ? `${b.date}T00:00:00+08:00` : b.date;
  return (
    compareInstantsDescending(aDate, bDate) || b.id.localeCompare(a.id, 'en', { numeric: true })
  );
}

export function getMomentList(): MomentItem[] {
  return momentFiles
    .keys()
    .filter((key) => momentFilePattern.test(key))
    .map((key) => {
      const { default: Content, frontMatter } = momentFiles(key);
      const { date, calendarDate } = normalizeMomentDate(frontMatter.date);

      return {
        id: key.slice(2, -3),
        date,
        calendarDate,
        title: frontMatter.title,
        location: frontMatter.location,
        images: normalizeImages(frontMatter.images),
        links: frontMatter.links ?? [],
        Content,
      };
    })
    .sort(compareMomentDates);
}
