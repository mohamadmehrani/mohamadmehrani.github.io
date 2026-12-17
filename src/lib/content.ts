import { getCollection, type CollectionEntry } from 'astro:content'
import { readFileSync, statSync } from 'node:fs'
import { social } from '../data/social'
import { resume } from '../data/resume'
import type { Locale } from '../i18n'

export type Project = CollectionEntry<'projects'>
export type Article = CollectionEntry<'blog'>
export async function published() {
  const [projects, blog] = await Promise.all([getCollection('projects'), getCollection('blog')])
  for (const entry of [...projects, ...blog]) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.id)) throw Error(`Invalid slug: ${entry.id}`)
  }
  return {
    projects: projects
      .filter((p) => p.data.published)
      .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id)),
    blog: blog
      .filter((p) => p.data.published)
      .sort((a, b) => a.data.order - b.data.order || +b.data.date - +a.data.date),
  }
}
export const links = Object.entries(social).filter(([key, value]) => {
  if (key === 'Email') return /^mailto:[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(value)
  if (!URL.canParse(value)) return false
  const url = new URL(value)
  return url.protocol === 'https:' && !url.username && !url.password
})
export function pdf(lang: Locale) {
  const file = resume.files[lang]
  if (!/^\/resume\/[\w-]+\.pdf$/.test(file)) return
  const path = 'public' + file
  if (!statSync(path, { throwIfNoEntry: false })?.isFile()) return
  const data = readFileSync(path)
  // Reject incomplete exports. Both classic xref tables and PDF 1.5+ streams are valid.
  if (!/^%PDF-\d\.\d/.test(data.subarray(0, 8).toString())) return
  const trailer = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(data.subarray(-1024).toString('latin1'))
  if (!trailer) return
  const offset = Number(trailer[1])
  if (offset > 0 && offset < data.length &&
    /^(xref\s|\d+\s+\d+\s+obj\b)/.test(data.subarray(offset, offset + 48).toString())) return file
}
const assets = import.meta.glob<{ default: ImageMetadata }>('/src/media/**/*.{webp,avif,png,jpg,jpeg}', {
  eager: true,
})
export const image = (src?: string) => assets['/src' + src]?.default
export const status = {
  development: ['In development', 'در حال توسعه'],
  completed: ['Completed', 'تکمیل شده'],
  maintenance: ['Maintenance', 'در حال نگهداری'],
  planned: ['Planned', 'برنامه‌ریزی شده'],
}
export const projectTypes = {
  concept: ['Concept · proposed stack', 'طرح اولیه · فناوری‌های پیشنهادی'],
  demo: ['Technical demo', 'نمونهٔ فنی'],
  personal: ['Personal project', 'پروژهٔ شخصی'],
  verified: ['Verified work', 'کار تأییدشده'],
}
