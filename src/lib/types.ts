export type EpisodeSummary = {
  slug: string;
  number: number | null;
  label: string;
  title: string;
  fullTitle: string;
  publishedAt: string;
  dateLabel: string;
  year: string;
  duration: string;
  durationLabel: string;
  isoDuration?: string;
  excerpt: string;
  searchText: string;
  image: string;
};

export type Episode = EpisodeSummary & {
  lead: string;
  html: string;
  enclosureUrl: string;
  enclosureBytes: number | null;
  spotifyUrl: string;
  guid: string;
};

export type Feed = {
  title: string;
  description: string;
  descriptionParagraphs: string[];
  image: string;
  link: string;
  episodes: Episode[];
};

export type EditorialItem = {
  title?: string;
  text: string;
  href?: string;
  date?: string;
  placeholder: boolean;
};

export type Person = {
  id: string;
  name: string;
  lecture: boolean;
  placeholder: boolean;
  source: string;
  paragraphs: string[];
};
