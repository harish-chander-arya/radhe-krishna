import type { Metadata } from 'next'
import { locale, type Language } from './index'
import pages from './pages.json'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const origin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (host ? 'https://' + host : 'http://localhost:3000'),
)

export function pageMetadata(lang: Language, route: keyof typeof pages, slug?: string): Metadata {
  const { t, services, business } = locale(lang)
  const service = slug ? services.find((item) => item.slug === slug) : undefined
  const [title, description] = pages[route]
  const path = slug ? route + slug + '/' : route
  const en = new URL(path, origin).href
  const hi = new URL('/hi' + path, origin).href
  const name = service?.title || t(title)
  return {
    title: path === '/' ? business.name + ' | ' + name : name + ' | ' + business.name,
    description: service?.description || t(description),
    icons: { icon: '/images/icon.png' },
    alternates: {
      canonical: lang === 'hi' ? hi : en,
      languages: { en, hi, 'x-default': en },
    },
  }
}
