export const categories = [
  'Beranda',
  'Terbaru',
  'Nasional',
  'Internasional',
  'Ekonomi',
  'Olahraga',
  'Teknologi',
  'Hiburan',
  'Gaya Hidup',
] as const

export type Category = (typeof categories)[number]
export type NewsCategory = Exclude<Category, 'Beranda'>

export const categorySlugs: Record<NewsCategory, string> = {
  Terbaru: 'terbaru',
  Nasional: 'nasional',
  Internasional: 'internasional',
  Ekonomi: 'ekonomi',
  Olahraga: 'olahraga',
  Teknologi: 'teknologi',
  Hiburan: 'hiburan',
  'Gaya Hidup': 'gaya-hidup',
}

export function getCategory(value: string | null | undefined): Category {
  return categories.find((category) => category === value) ?? 'Beranda'
}

export function getCategoryFromSlug(slug: string): NewsCategory | undefined {
  return (Object.entries(categorySlugs) as [NewsCategory, string][])
    .find(([, value]) => value === slug)?.[0]
}
