import { locale, type LocaleProps } from '@/lib/i18n'
import HeroCarousel from '@/components/HeroCarousel'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Star, Flower2, Calendar, Languages, HandHeart } from 'lucide-react'
import { gallery, featured as popular } from '@/lib/data'
import { Photo, Title, ServiceCard, FAQ, BookingSteps, CTA } from '@/components/ui'
export default function Home({ lang }: LocaleProps) {
  const { t, url, services, business } = locale(lang)
  const featured = popular.map((p) => services.find((x) => x.slug === p.slug)!)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: business.name,
            telephone: business.dial,
            email: business.email,
            address: business.address,
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: t('WhatsApp'),
              url: business.whatsappUrl,
            },
          }).replace(/</g, '\\u003c'),
        }}
      />
      <HeroCarousel lang={lang} />
      <section className="bg-paper border-y border-sand">
        <div className="shell grid grid-cols-2 lg:grid-cols-4 py-6 lg:py-8 gap-y-5">
          {[
            [t('Since 2000'), t('Serving families')],
            ['4.9/5', t('Listed Justdial rating')],
            [String(services.length), t('Rituals & consultations')],
            [t('Kolkata'), t('Home & venue pujas')],
          ].map(([v, l], i) => (
            <div
              key={l}
              className={
                'text-center px-2 lg:px-6 ' +
                (i % 2 === 0 ? 'border-r border-sand' : '') +
                (i === 1 ? ' lg:border-r lg:border-sand' : '')
              }
            >
              <p className="font-display text-wine text-4xl sm:text-5xl font-semibold leading-tight">
                {v}
              </p>
              <p className="text-[11px] text-muted mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="shell grid lg:grid-cols-[1fr_1.04fr] items-center gap-12 lg:gap-24">
          <div className="relative min-h-[300px] sm:min-h-[470px] pb-16 pr-16">
            <div className="absolute inset-y-0 left-0 right-[15%] bottom-16 rounded-tl-[100px] overflow-hidden">
              <Photo name="ritual" alt={t('Sacred offerings and brass puja thali')} />
            </div>
            <div className="absolute right-0 bottom-0 w-[42%] aspect-[.9] border-[7px] border-paper shadow-xl rounded-br-[80px] overflow-hidden">
              <Photo name="havan" alt={t('Sacred havan fire')} />
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5">{t('About Pandit Ji')}</p>
            <h2 className="headline">
              {t('A life rooted in')} <em className="text-wine">{t('faith & devotion.')}</em>
            </h2>
            <p className="copy mt-6">{t('based_in_new_town_kolkata_pandit_radhe_krishna')}</p>
            <p className="copy mt-4">{t('from_wedding_rituals_to_new_homes_from_devotional')}</p>
            <Link href={url('/about/')} className="textlink mt-7">
              {t('Discover our approach')} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-[#f0e9dc]">
        <div className="shell">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Title
              label={t('Our sacred services')}
              title={t('Rituals for every chapter of life.')}
              description={t('find_the_right_ceremony_for_your_family_your')}
            />
            <Link className="btn-outline self-start lg:self-end" href={url('/services/')}>
              {t('All puja services')} <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2 lg:row-span-2">
              <ServiceCard lang={lang} service={featured[0]} large />
            </div>
            {featured.slice(1, 3).map((s) => (
              <ServiceCard lang={lang} service={s} key={s.slug} />
            ))}
            {featured.slice(3).map((s) => (
              <ServiceCard lang={lang} service={s} key={s.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-night text-paper overflow-hidden">
        <div className="shell grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 sm:py-24">
          <div className="relative overflow-hidden rounded-t-[120px] rounded-b-[5px] h-[340px] sm:h-[500px]">
            <Photo
              name="astrology"
              alt={t('traditional_astrological_chart_brass_zodiac_wheel_and_diya')}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/30 to-transparent" />
          </div>
          <div>
            <p className="eyebrow !text-[#e2bc80] mb-5">{t('Vedic astrology')}</p>
            <h2 className="headline">
              {t('Ancient wisdom.')}
              <br />
              <em className="text-[#e2bc80]">{t('Personal guidance.')}</em>
            </h2>
            <p className="copy !text-white/65 mt-5">
              {t('explore_traditional_astrological_perspectives_and_personal_questions_through')}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-x-5">
              {[
                ['kundali-analysis', t('Kundali analysis')],
                ['marriage-compatibility', t('Marriage matching')],
                ['muhurat', t('Muhurat selection')],
                ['vastu-consultation', t('Vastu consultation')],
              ].map(([slug, t]) => (
                <Link
                  key={slug}
                  href={url('/services/' + slug + '/')}
                  className="flex justify-between items-center gap-2 py-4 border-b border-white/15 text-sm hover:text-[#e2bc80]"
                >
                  {t}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
            <Link href={url('/astrology/')} className="btn !bg-[#e2bc80] !text-night mt-8">
              {t('Explore consultations')} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell grid lg:grid-cols-[.85fr_1.15fr] gap-12 lg:gap-24">
          <Title
            label={t('Our approach')}
            title={t('Care in every detail.')}
            description={t('we_help_you_prepare_for_your_ceremony_with')}
          />
          <div className="border-t border-sand">
            {[
              {
                Icon: Flower2,
                t: t('Traditional Vedic rituals'),
                d: t('sacred_observances_rooted_in_timehonoured_hindu_practices'),
              },
              {
                Icon: HandHeart,
                t: t('Personalized guidance'),
                d: t('discuss_the_customs_and_requirements_that_matter_to'),
              },
              {
                Icon: Calendar,
                t: t('Thoughtful planning'),
                d: t('confirm_dates_venue_and_puja_samagri_before_your'),
              },
              {
                Icon: Languages,
                t: t('Clear communication'),
                d: t('discuss_your_preferred_ceremony_language_and_practical_arrangements'),
              },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="flex gap-5 py-6 border-b border-sand">
                <Icon className="text-wine shrink-0" size={30} strokeWidth={1.3} />
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-none">{t}</h3>
                  <p className="copy !text-sm mt-2">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white/50 border-y border-sand section">
        <div className="shell">
          <div className="mb-12">
            <Title
              label={t('Plan your puja')}
              title={t('An effortless journey.')}
              description={t('from_your_first_enquiry_to_the_sacred_ceremony')}
            />
          </div>
          <BookingSteps lang={lang} />
          <Link href={url('/booking/')} className="btn mt-10">
            {t('Start your enquiry')} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="flex flex-wrap gap-6 justify-between items-end mb-9">
            <Title label={t('Sacred moments')} title={t('A glimpse of devotion.')} />
            <Link href={url('/gallery/')} className="textlink">
              {t('Explore gallery')} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {gallery.slice(1, 5).map((g, i) => (
              <Link
                key={g.image}
                href={url('/gallery/')}
                className={'group overflow-hidden rounded-md aspect-[.83] ' + (i % 2 ? 'lg:mt-12' : '')}
              >
                <Photo
                  name={g.image}
                  alt={t(g.category) + t(' ceremony')}
                  className="group-hover:scale-105 transition duration-500"
                />
              </Link>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">{t('Illustrative devotional photography.')}</p>
        </div>
      </section>
      <section className="bg-[#ebdfcc] py-16 sm:py-24">
        <div className="shell grid lg:grid-cols-[.75fr_1.25fr] items-center gap-10">
          <div className="text-center lg:border-r border-gold/40 lg:pr-10">
            <div className="flex justify-center text-wine gap-1 mb-3">
              {Array.from({ length: 5 }, (_, i) => (
                <Star size={22} key={i} fill="currentColor" />
              ))}
            </div>
            <p className="font-display text-[100px] leading-none text-wine">
              4.9<span className="text-4xl">/5</span>
            </p>
            <p className="text-xs text-muted mt-2">{t('Rating shown in prior Justdial listing')}</p>
          </div>
          <div>
            <Title
              label={t('Devotee feedback')}
              title={t('Trust built through devotion.')}
              description={t('read_experiences_shared_by_customers_on_justdial_and')}
            />
            <a href={business.justdial} target="_blank" rel="noreferrer" className="btn mt-6">
              {t('Read customer reviews')} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-24">
          <div>
            <Title
              label={t('Questions & answers')}
              title={t('Before your ceremony.')}
              description={t('here_are_a_few_things_to_know_when')}
            />
            <Link href={url('/faq/')} className="textlink mt-5">
              {t('All frequently asked questions')} <ArrowUpRight size={16} />
            </Link>
          </div>
          <FAQ lang={lang} limit={5} />
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
