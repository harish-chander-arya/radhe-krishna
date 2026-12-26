import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Privacy')}
        title={t('Privacy notice.')}
        description={t('how_the_static_website_handles_your_enquiry')}
      />
      <section className="section">
        <div className="shell max-w-4xl space-y-6 copy">
          <p>{t('this_website_does_not_have_a_booking_database')}</p>
          <p>{t('when_you_choose_to_continue_on_whatsapp_the')}</p>
          <p>{t('our_hosting_provider_may_process_technical_access_information')}</p>
          <p>{t('we_store_your_language_preference_in_this_browser')}</p>
        </div>
      </section>
    </>
  )
}
