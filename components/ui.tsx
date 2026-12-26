import { locale, type LocaleProps } from '@/lib/i18n'
import Link from 'next/link'
import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  CalendarCheck,
  Phone,
  Flower2,
  MapPin,
} from 'lucide-react'
import { Service } from '@/lib/data'
export function Photo({
  name,
  alt,
  className = '',
  loading = 'lazy',
}: {
  name: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}) {
  return (
    <img
      src={'/images/' + name + '.webp'}
      alt={alt}
      className={'photo ' + className}
      loading={loading}
      decoding="async"
    />
  )
}
export function Title({
  label,
  title,
  description,
  light = false,
}: {
  label?: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <div className="max-w-3xl">
      {label && <p className={'eyebrow mb-5 ' + (light ? '!text-[#e2bc80]' : '')}>{label}</p>}
      <h2 className={'headline ' + (light ? 'text-paper' : '')}>{title}</h2>
      {description && (
        <p className={'mt-5 copy max-w-xl ' + (light ? '!text-white/65' : '')}>{description}</p>
      )}
    </div>
  )
}
// Keep long transliterated names intact when the image or card arrow narrows the column.
function hasLongWord(title: string) {
  return title.split(/\s+/).some(word => word.length >= 15)
}

export function PageHero({
  lang,
  title,
  label,
  description,
  image,
  imageAlt,
}: LocaleProps & { title: string; label: string; description: string; image?: string; imageAlt?: string }) {
  const { t, url } = locale(lang)
  return (
    <section className="border-b border-sand hero-panel">
      <div className="shell pt-8 pb-16 sm:pb-24">
        <div className="flex gap-2 items-center text-xs text-muted mb-10 sm:mb-16">
          <Link href={url('/')} className="hover:text-wine">
            {t('Home')}
          </Link>
          <ChevronRight size={13} />
          <span>{label}</span>
        </div>
        <div className={'grid items-center gap-10 ' + (image ? 'lg:grid-cols-[1.05fr_.95fr]' : '')}>
          <div className="min-w-0 [container-type:inline-size]">
            <p className="eyebrow mb-5">{label}</p>
            <h1
              className={hasLongWord(title)
                ? 'headline max-w-4xl !text-[min(52px,15cqi)] sm:!text-[min(76px,15cqi)] lg:!text-[min(90px,15cqi)]'
                : 'headline !text-[52px] sm:!text-[76px] lg:!text-[90px] max-w-4xl'}
            >
              {title}
            </h1>
            <p className="copy mt-5 max-w-xl">{description}</p>
          </div>
          {image && (
            <div className="h-64 sm:h-80 overflow-hidden rounded-t-[100px] rounded-br-[12px]">
              <Photo
                name={image}
                alt={imageAlt ?? label + t(' — illustrative devotional photograph')}
                loading="eager"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
export function ServiceCard({
  lang,
  service,
  large = false,
}: LocaleProps & { service: Service; large?: boolean }) {
  const { t, url, services } = locale(lang)
  return (
    <Link
      href={url('/services/' + service.slug + '/')}
      className={
        'group relative block overflow-hidden text-white bg-night isolate rounded-[6px] ' +
        (large ? 'min-h-[420px] h-full' : 'min-h-[310px]')
      }
    >
      <Photo
        name={service.image}
        alt={service.imageAlt ?? service.title + t(' ritual illustration')}
        className="absolute inset-0 transition duration-500 group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <span className="text-[10px] uppercase font-semibold tracking-[.18em] text-[#ecd8b5]">
          {t(service.category)}
        </span>
        <div className="flex items-end gap-3 justify-between mt-2">
          <div className="min-w-0 flex-1 [container-type:inline-size]">
            <h3 className={'font-display font-semibold leading-none [overflow-wrap:anywhere] ' +
              (hasLongWord(service.title) ? 'text-[min(30px,13cqi)] sm:text-[min(36px,13cqi)]' : 'text-3xl sm:text-4xl')}>
              {service.title}
            </h3>
            <p className="text-xs text-white/80 mt-2 leading-relaxed max-w-[300px]">
              {service.description}
            </p>
          </div>
          <span className="border border-white/60 bg-white/10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full group-hover:bg-white group-hover:text-night transition">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  )
}
export function FAQ({ lang, limit }: LocaleProps & { limit?: number }) {
  const { t, faqs } = locale(lang)
  return (
    <div className="border-t border-sand">
      {faqs.slice(0, limit ?? faqs.length).map(([q, a]) => (
        <details key={q} className="group border-b border-sand py-5">
          <summary className="cursor-pointer flex justify-between items-center gap-6 font-semibold list-none [&::-webkit-details-marker]:hidden">
            {q}
            <span className="text-wine text-2xl group-open:rotate-45 transition leading-none shrink-0">
              +
            </span>
          </summary>
          <p className="copy mt-4 pr-8">{a}</p>
        </details>
      ))}
    </div>
  )
}
export function BookingSteps({ lang }: LocaleProps) {
  const { t } = locale(lang)
  const steps = [
    {
      title: t('Choose a ceremony'),
      body: t('explore_the_services_and_find_the_ritual_that'),
      Icon: Flower2,
    },
    {
      title: t('Share your plans'),
      body: t('tell_us_your_preferred_date_venue_and_family'),
      Icon: Phone,
    },
    {
      title: t('Confirm arrangements'),
      body: t('agree_on_timing_fees_and_puja_materials_directly'),
      Icon: CalendarCheck,
    },
    {
      title: t('Celebrate with devotion'),
      body: t('welcome_your_sacred_occasion_with_loved_ones'),
      Icon: MapPin,
    },
  ]
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
      {steps.map(({ title, body, Icon }, i) => (
        <div className="lg:border-r last:border-0 border-sand lg:px-6 first:pl-0" key={title}>
          <div className="flex items-center justify-between border-b border-sand pb-4 mb-5">
            <Icon className="text-wine" size={25} strokeWidth={1.4} />
            <span className="font-display text-gold text-3xl">0{i + 1}</span>
          </div>
          <h3 className="font-display text-[30px] font-semibold leading-none">{title}</h3>
          <p className="copy mt-3 !text-sm">{body}</p>
        </div>
      ))}
    </div>
  )
}
export function CTA({ lang }: LocaleProps) {
  const { t, url } = locale(lang)
  return (
    <section className="bg-wine text-paper">
      <div className="shell py-14 sm:py-20 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <h2 className="font-display font-semibold text-[44px] sm:text-6xl leading-none">
            {t('Every auspicious beginning')}
            <br className="hidden sm:block" /> {t('deserves care.')}
          </h2>
          <p className="mt-4 text-white/75 text-sm">{t('let_us_help_you_plan_your_next_sacred')}</p>
        </div>
        <Link
          className="btn !bg-paper !text-wine hover:!bg-[#f0e3cd] self-start"
          href={url('/booking/')}
        >
          {t('Enquire about your puja')} <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  )
}
export function ContactInfo({ lang }: LocaleProps) {
  const { t, business } = locale(lang)
  return (
    <div className="space-y-7">
      <div>
        <p className="eyebrow mb-3">{t('Call Pandit Ji')}</p>
        <a href={business.phoneUrl} className="font-display text-4xl text-wine hover:underline">
          {business.phone}
        </a>
        <div className="mt-3 grid justify-items-start gap-2 text-sm text-wine">
          <a className="hover:underline" href={business.whatsappUrl}>
            {t('WhatsApp')} {business.whatsapp}
          </a>
          <a className="break-all hover:underline" href={business.emailUrl}>
            {business.email}
          </a>
        </div>
        <p className="copy mt-2">{t('discuss_your_ceremony_and_appointment_availability')}</p>
      </div>
      <div className="border-t border-sand pt-6">
        <p className="eyebrow mb-3">{t('Visit our location')}</p>
        <p className="copy !text-ink">{business.address}</p>
        <a href={business.map} target="_blank" rel="noreferrer" className="textlink mt-3">
          {t('Open in Google Maps')} <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="border-t border-sand pt-6">
        <p className="eyebrow mb-3">{t('Verified listing')}</p>
        <a href={business.justdial} target="_blank" rel="noreferrer" className="textlink">
          {t('Visit Justdial profile')} <ArrowRight size={15} />
        </a>
      </div>
    </div>
  )
}
