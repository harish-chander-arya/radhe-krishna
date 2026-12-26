import { locale, type LocaleProps } from '@/lib/i18n'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero, Title, ServiceCard, CTA } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t, url, services } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Vedic astrology')}
        title={t('Ancient wisdom. Personal guidance.')}
        description={t('explore_traditional_vedic_astrological_interpretations_and_spiritual_practices')}
        image="astrology"
      />
      <section className="section">
        <div className="shell">
          <div className="grid lg:grid-cols-[1fr_350px] gap-8 items-end mb-12">
            <Title
              title={t('Find your consultation.')}
              description={t('discuss_birth_charts_family_traditions_and_auspicious_dates')}
            />
            <div className="bg-night text-paper rounded-lg p-7">
              <p className="text-sm text-[#e2bc80]">{t('Listed consultation fee')}</p>
              <p className="font-display text-5xl mt-2">₹2,100</p>
              <p className="text-xs text-white/60 mt-2">
                {t('Confirm current charges before booking.')}
              </p>
              <Link
                href={url('/booking/?service=kundali-analysis')}
                className="btn !bg-[#e2bc80] !text-night mt-5"
              >
                {t('Enquire now')} <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services
              .filter((s) => s.category === 'Astrology & remedies')
              .map((s) => (
                <ServiceCard lang={lang} service={s} key={s.slug} />
              ))}
          </div>
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
