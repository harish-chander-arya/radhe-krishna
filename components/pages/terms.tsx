import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Terms')}
        title={t('Service information.')}
        description={t('important_information_when_arranging_a_ceremony_or_consultation')}
      />
      <section className="section">
        <div className="shell max-w-4xl space-y-6 copy">
          <p>{t('website_content_is_for_general_information_the_listed')}</p>
          <p>{t('astrology_and_spiritual_rituals_are_traditional_beliefbased_practices')}</p>
          <p>{t('no_payments_are_processed_on_this_website_discuss')}</p>
        </div>
      </section>
    </>
  )
}
