import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero, ContactInfo, Title } from '@/components/ui'
import { BookingForm } from '@/components/interactive'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Contact')}
        title={t('Let’s plan your sacred occasion.')}
        description={t('discuss_your_preferred_puja_date_and_location_with')}
      />
      <section className="section">
        <div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-20">
          <div>
            <Title title={t('Connect with us.')} />
            <div className="mt-8">
              <ContactInfo lang={lang} />
            </div>
          </div>
          <BookingForm lang={lang} />
        </div>
      </section>
    </>
  )
}
