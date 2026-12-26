'use client'

import { Globe2 } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { locale, type LocaleProps } from '@/lib/i18n'

export default function LanguageSwitch({ lang }: LocaleProps) {
  const path = usePathname().replace(/^\/hi(?=\/|$)/, '') || '/'
  return (
    <div
      role="group"
      aria-label={locale(lang).t('Language')}
      className="inline-flex w-fit shrink-0 items-center rounded-full border border-gold/50 bg-paper p-1 text-wine"
    >
      <Globe2 size={16} className="mx-1.5 text-gold" aria-hidden />
      {(['en', 'hi'] as const).map((code) => {
        const href = locale(code).url(path)
        return (
          <a
            key={code}
            lang={code}
            hrefLang={code}
            href={href}
            aria-current={lang === code ? 'true' : undefined}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              try {
                localStorage.setItem('language', code)
              } catch {}
              if (code !== lang) location.assign(href + location.search + location.hash)
            }}
            className={
              'grid h-8 w-10 place-items-center rounded-full text-xs font-bold transition-colors ' +
              (code === lang ? 'bg-wine text-paper' : 'hover:bg-gold/15')
            }
          >
            {code === 'en' ? 'EN' : 'हिंदी'}
          </a>
        )
      })}
    </div>
  )
}
