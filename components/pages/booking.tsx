import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero, ContactInfo, FAQ } from '@/components/ui'
import { BookingForm } from '@/components/interactive'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Booking enquiry')}
        title={t('Make your next beginning meaningful.')}
        description={t('share_a_few_details_to_discuss_availability_and')}
      />
      <section className="section">
        <div className="shell grid lg:grid-cols-[1.2fr_.8fr] gap-10 lg:gap-20">
          <BookingForm lang={lang} />
          <div>
            <ContactInfo lang={lang} />
            <h2 className="font-display text-4xl font-semibold mt-10 mb-5">{t('Before you book')}</h2>
            <FAQ lang={lang} limit={3} />
          </div>
        </div>
      </section>
    </>
  )
}
