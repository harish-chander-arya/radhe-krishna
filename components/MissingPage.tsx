import { locale, type LocaleProps } from '@/lib/i18n'
export default function MissingPage({ lang }: LocaleProps) {
  const { t, url } = locale(lang)
  return (
    <div className="section shell text-center">
      <h1 className="headline">{t('Page not found.')}</h1>
      <p className="copy mt-4">{t('The page may have moved.')}</p>
      <a className="btn mt-7" href={url('/')}>
        {t('Return home')}
      </a>
    </div>
  )
}
