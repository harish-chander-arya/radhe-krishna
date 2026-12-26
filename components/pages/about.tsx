import { locale, type LocaleProps } from '@/lib/i18n'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, HeartHandshake, Landmark, Users } from 'lucide-react'
import { PageHero, Photo, Title, BookingSteps, CTA } from '@/components/ui'

export default function Page({ lang }: LocaleProps) {
  const { t, url, services, business } = locale(lang)
  const values = [
    {
      Icon: HeartHandshake,
      title: t('Care for every family'),
      text: t('every_ceremony_begins_with_listening_to_your_familys'),
    },
    {
      Icon: BookOpen,
      title: t('Grounded in tradition'),
      text: t('prayers_and_rituals_draw_upon_hindu_traditions_vedic'),
    },
    {
      Icon: Users,
      title: t('Personal attention'),
      text: t('discuss_the_format_language_venue_and_duration_so'),
    },
    {
      Icon: Landmark,
      title: t('Clear arrangements'),
      text: t('fees_puja_materials_and_venue_requirements_are_confirmed'),
    },
  ]
  return (
    <>
      <PageHero
        lang={lang}
        label={t('About us')}
        title={t('Tradition, devotion & personal care.')}
        description={t('serving_families_in_kolkata_with_traditional_hindu_rituals')}
        image="ritual"
      />

      <section className="section">
        <div className="shell grid lg:grid-cols-[1.08fr_.92fr] gap-12 lg:gap-20 items-center">
          <div>
            <Title label={t('Meet Pandit Ji')} title={t('A sacred practice rooted in reverence.')} />
            <p className="copy mt-6"> {t('pandit_radhe_krishna_shastri_is_a_hindu_priest')} </p>
            <p className="copy mt-4"> {t('from_life_ceremonies_and_home_pujas_to_havans')} </p>
            <div className="mt-8 border-l-2 border-gold pl-5">
              <p className="font-display text-2xl font-semibold text-wine">
                {t('a_meaningful_ritual_begins_with_preparation_and_personal')}
              </p>
            </div>
          </div>
          <div className="relative h-[420px] sm:h-[520px] pr-8 sm:pr-12 pb-8">
            <div className="absolute inset-y-0 right-0 w-[86%] rounded-t-[140px] overflow-hidden">
              <Photo name="hero" alt={t('illustrative_vedic_ritual_performed_in_a_temple_setting')} />
            </div>
            <div className="absolute left-0 bottom-0 w-[180px] sm:w-[210px] rounded-br-[70px] bg-wine text-paper p-6 sm:p-8 shadow-xl">
              <p className="eyebrow !text-[#e2bc80] !text-[9px] mb-3">{t('Based in')}</p>
              <p className="font-display text-3xl sm:text-4xl font-semibold leading-none">
                {t('New Town')}
                <br />
                {t('Kolkata')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[#f0e9dc]">
        <div className="shell">
          <Title label={t('Our approach')} title={t('Tradition with thoughtful attention.')} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px mt-10 bg-sand border border-sand">
            {values.map(({ Icon, title, text }) => (
              <article key={title} className="bg-[#f7f2e7] p-7 sm:p-8">
                <Icon size={34} strokeWidth={1.25} className="text-wine" />
                <h3 className="font-display text-[30px] font-semibold leading-none mt-8">{title}</h3>
                <p className="copy mt-4 !text-sm">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-24 items-center">
          <div className="relative h-[350px] sm:h-[460px] overflow-hidden rounded-t-[120px] rounded-br-[8px]">
            <Photo name="satyanarayan" alt={t('Illustrative Satyanarayan puja altar')} />
          </div>
          <div>
            <Title label={t('How we serve')} title={t('The right rituals for your occasion.')} />
            <p className="copy mt-6">
              {' '}
              {t('the_practice_supports_family_celebrations_devotional_worship_sacred')}{' '}
            </p>
            <div className="mt-7 grid sm:grid-cols-2 border-y border-sand">
              {[
                [t('Life ceremonies'), t('Weddings, naming and ancestral rites')],
                [t('Home & family'), t('Housewarming, Vastu and special pujas')],
                [t('Devotional worship'), t('Havan, Shiva, Durga and Vishnu pujas')],
                [t('Astrology'), t('Kundali, muhurat, Vastu and numerology')],
              ].map(([name, detail], i) => (
                <div
                  key={name}
                  className={'py-5 pr-5 ' + (i % 2 ? 'sm:border-l sm:border-sand sm:pl-5' : '')}
                >
                  <p className="font-semibold text-wine">{name}</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
            <Link href={url('/services/')} className="textlink mt-7">
              {' '}
              {t('Explore puja services')} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-[#f0e9dc]">
        <div className="shell">
          <div className="mb-10">
            <Title label={t('Planning together')} title={t('A ceremony made personal.')} />
          </div>
          <BookingSteps lang={lang} />
        </div>
      </section>

      <section className="section">
        <div className="shell flex flex-col sm:flex-row gap-8 justify-between items-start sm:items-center border-b border-sand pb-12">
          <div>
            <p className="eyebrow mb-4">{t('Visit or enquire')}</p>
            <p className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              {t('New Town, Kolkata')}
            </p>
            <p className="copy mt-3">{business.address}</p>
          </div>
          <Link href={url('/contact/')} className="btn">
            {' '}
            {t('Contact Pandit Ji')} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <CTA lang={lang} />
    </>
  )
}
