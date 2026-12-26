import '@fontsource-variable/manrope'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource-variable/noto-sans-devanagari'
import '@fontsource-variable/noto-serif-devanagari'
import '@/app/globals.css'
import { Header, Footer } from './chrome'
import { locale, type LocaleProps } from '@/lib/i18n'

export default function SiteLayout({ lang, children }: React.PropsWithChildren<LocaleProps>) {
  return (
    <html lang={lang}>
      <head>
        {lang === 'en' && (
          <script
            dangerouslySetInnerHTML={{
              __html:
                "try{if(localStorage.getItem('language')==='hi'&&!/^\\/hi(\\/|$)/.test(location.pathname))location.replace('/hi'+location.pathname+location.search+location.hash)}catch{}",
            }}
          />
        )}
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:p-3"
        >
          {locale(lang).t('Skip to content')}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
