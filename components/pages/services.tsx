import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero, CTA } from '@/components/ui'
import { ServiceDirectory } from '@/components/interactive'

export default function Page({ lang }: LocaleProps) {
  const { t, services } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Our services')}
        title={t('Sacred rituals for every occasion.')}
        description={t('browse_traditional_hindu_ceremonies_and_astrology_consultations_enquire')}
        image="havan"
      />
      <section className="section">
        <div className="shell">
          <ServiceDirectory lang={lang} />
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
