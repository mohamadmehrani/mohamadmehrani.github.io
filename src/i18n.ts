export const pages = {
  home: ['Home', 'خانه'],
  projects: ['Projects', 'پروژه‌ها'],
  about: ['About', 'درباره من'],
  services: ['Services', 'خدمات'],
  blog: ['Blog', 'وبلاگ'],
  skills: ['Skills', 'مهارت‌ها'],
  experience: ['Experience', 'سوابق کاری'],
  achievements: ['Achievements', 'دستاوردها'],
  resume: ['Resume', 'رزومه'],
  contact: ['Contact', 'تماس'],
  '404': ['Page not found', 'صفحه پیدا نشد'],
}
export type Page = keyof typeof pages
export const routes = Object.keys(pages) as Page[]
export type Locale = 0 | 1
export function locale(lang: Locale) {
  const t = (en: string, fa?: string) => (lang && fa?.trim() ? fa : en)
  const path = (page: string, l = lang) =>
    page === '404' && !l ? '/404.html' : (l ? '/fa/' : '/') + (page === 'home' ? '' : page + '/')
  const label = (page: Page) => pages[page][lang]
  return { t, path, label }
}
