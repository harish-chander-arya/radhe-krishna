import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero, FAQ, CTA } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('FAQs')}
        title={t('Your questions, answered.')}
        description={t('find_helpful_information_about_booking_a_traditional_puja')}
      />
      <section className="section">
        <div className="shell max-w-4xl">
          <FAQ lang={lang} />
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
