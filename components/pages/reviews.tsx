import { locale, type LocaleProps } from '@/lib/i18n'
import { Star, ArrowUpRight } from 'lucide-react'

import { PageHero, CTA } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t, business } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Reviews')}
        title={t('Devotion shared by families.')}
        description={t('read_genuine_customer_feedback_directly_on_the_businesss')}
      />
      <section className="section">
        <div className="shell">
          <div className="max-w-xl mx-auto text-center border border-sand p-10 sm:p-16 bg-white/60 rounded-xl">
            <div className="flex gap-1 justify-center text-gold">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} fill="currentColor" />
              ))}
            </div>
            <p className="font-display text-8xl text-wine mt-4">4.9/5</p>
            <p className="copy mt-3">{t('previously_listed_justdial_rating_check_the_profile_for')}</p>
            <a href={business.justdial} className="btn mt-6" target="_blank" rel="noreferrer">
              {t('Read reviews on Justdial')} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
