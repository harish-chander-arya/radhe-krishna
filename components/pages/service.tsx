import { locale, type LocaleProps } from '@/lib/i18n'
import Link from 'next/link'
import { whatsappEnquiry } from '@/lib/data'
import { notFound } from 'next/navigation'
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react'

import { PageHero, Title, ServiceCard, CTA } from '@/components/ui'
export default function Page({ lang, slug }: LocaleProps & { slug: string }) {
  const { t, url, services, business } = locale(lang)
  const s = services.find((x) => x.slug === slug)
  if (!s) notFound()
  const related = services.filter((x) => x.category === s.category && x.slug !== slug).slice(0, 3)
  return (
    <>
      <PageHero
        lang={lang}
        label={t(s.category)}
        title={s.title}
        description={s.description}
        image={s.image}
        imageAlt={s.imageAlt}
      />
      <section className="section">
        <div className="shell grid lg:grid-cols-[1.2fr_.8fr] gap-10 lg:gap-20">
          <div>
            <Link href={url('/services/')} className="textlink mb-8">
              {t('← Back to services')}
            </Link>
            <Title title={t('About this ceremony')} />
            <p className="copy mt-5">{s.details}</p>
            <h2 className="font-display text-4xl font-semibold mt-9">{t('What we can discuss')}</h2>
            <ul className="mt-4 divide-y divide-sand">
              {s.includes.map((t) => (
                <li key={t} className="py-4 flex gap-3 items-center text-sm">
                  <CheckCircle2 className="text-wine shrink-0" size={19} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="copy !text-sm mt-6">
              {t('the_exact_ceremony_duration_materials_and_charges_are')}
            </p>
          </div>
          <aside className="self-start bg-[#f0e9dc] rounded-xl p-7 sm:p-10 border border-sand">
            <p className="eyebrow mb-3">{t('Plan your ceremony')}</p>
            <h2 className="font-display text-4xl font-semibold leading-none">
              {t('Request a booking')}
            </h2>
            <p className="copy mt-4">{t('share_your_preferred_date_and_location_for_an')}</p>
            <Link href={url('/booking/?service=' + s.slug)} className="btn w-full mt-7">
              {t('Book Now')} <ArrowUpRight size={16} />
            </Link>
            <a
              href={whatsappEnquiry(t('serviceEnquiry').replace('{service}', s.title))}
              className="btn-outline w-full mt-3"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> {t('Enquire on WhatsApp')}
            </a>
            <a href={business.phoneUrl} className="btn-outline w-full mt-3">
              <Phone size={16} /> {t('Call Pandit Ji')}
            </a>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section bg-[#f0e9dc]">
          <div className="shell">
            <div className="mb-8">
              <Title title={t('Related services')} />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((x) => (
                <ServiceCard lang={lang} service={x} key={x.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CTA lang={lang} />
    </>
  )
}
