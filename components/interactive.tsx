'use client'
import { locale, type LocaleProps } from '@/lib/i18n'
import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, Search, X, ChevronLeft, ChevronRight, MessageCircle, Phone } from 'lucide-react'
import { categories, gallery, Category } from '@/lib/data'
import { Photo, ServiceCard } from './ui'
export function ServiceDirectory({ lang, astrology = false }: LocaleProps & { astrology?: boolean }) {
  const { t, services } = locale(lang)
  const [category, setCategory] = useState<Category>(astrology ? 'Astrology & remedies' : 'All services')
  const [q, setQ] = useState('')
  const result = services.filter(
    (s) =>
      (category === 'All services' || category === s.category) &&
      (!q ||
        [s.title, s.description, t(s.category), s.slug]
          .join(' ')
          .toLowerCase()
          .includes(q.toLowerCase())),
  )
  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between mb-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by category')}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={
                'rounded-full py-3 px-4 text-xs font-semibold border transition ' +
                (category === c
                  ? 'bg-wine text-white border-wine'
                  : 'text-muted border-sand hover:border-wine')
              }
            >
              {t(c)}
            </button>
          ))}
        </div>
        <label className="relative block">
          <Search size={17} className="absolute left-4 top-3.5 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="field !pl-11"
            placeholder={t('Search a service')}
            aria-label={t('Search a service')}
          />
        </label>
      </div>
      <p className="text-xs text-muted mb-5" aria-live="polite">
        {result.length} {result.length === 1 ? t('service') : t('services')}
      </p>
      {result.length ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {result.map((service) => (
            <ServiceCard lang={lang} key={service.slug} service={service} />
          ))}
        </div>
      ) : (
        <div className="border border-sand p-10 text-center">
          <p>{t('No matching services.')}</p>
          <button
            className="textlink mt-4"
            onClick={() => {
              setQ('')
              setCategory('All services')
            }}
          >
            {t('Clear filters')}
          </button>
        </div>
      )}
    </>
  )
}
export function GalleryGrid({ lang }: LocaleProps) {
  const { t } = locale(lang)
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const visible = gallery.filter((x) => filter === 'All' || x.category === filter)
  useEffect(() => {
    if (index === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIndex(null)
      if (event.key === 'ArrowRight') setIndex((v) => (v === null ? null : (v + 1) % visible.length))
      if (event.key === 'ArrowLeft')
        setIndex((v) => (v === null ? null : (v + visible.length - 1) % visible.length))
      if (event.key === 'Tab') {
        event.preventDefault()
        const controls = Array.from(
          document.querySelectorAll<HTMLButtonElement>('[data-lightbox-control]'),
        )
        const i = controls.indexOf(document.activeElement as HTMLButtonElement)
        controls[(i + (event.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      previousFocus.current?.focus()
    }
  }, [index === null, visible.length])
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {Array.from(new Set(['All', ...gallery.map((item) => item.category)])).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={
              'border px-5 py-3 text-xs font-bold rounded-full ' +
              (filter === c ? 'bg-wine text-white border-wine' : 'border-sand')
            }
          >
            {t(c)}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((g, i) => (
          <button
            key={g.image}
            onClick={(e) => {
              previousFocus.current = e.currentTarget
              setIndex(i)
            }}
            className="text-left relative group overflow-hidden aspect-[4/3] rounded-md"
          >
            <Photo
              name={g.image}
              alt={t(g.category) + t(' — illustrative photograph')}
              className="group-hover:scale-105 transition duration-500"
            />
            <span className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-white font-display text-2xl">
              {t(g.category)} <ArrowUpRight className="inline float-right" size={18} />
            </span>
          </button>
        ))}
      </div>
      {index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Gallery image viewer')}
          className="fixed inset-0 bg-black/95 text-white z-[100] flex items-center justify-center p-6"
          onClick={() => setIndex(null)}
        >
          <button
            ref={closeRef}
            data-lightbox-control
            onClick={() => setIndex(null)}
            className="absolute top-5 right-5 p-3 rounded-full border border-white/50"
            aria-label={t('Close image')}
          >
            <X />
          </button>
          <button
            data-lightbox-control
            className="absolute left-4 p-3 rounded-full bg-black/60"
            aria-label={t('Previous image')}
            onClick={(e) => {
              e.stopPropagation()
              setIndex((index + visible.length - 1) % visible.length)
            }}
          >
            <ChevronLeft />
          </button>
          <figure className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={'/images/' + visible[index].image + '.webp'}
              alt={t(visible[index].category)}
              className="max-h-[72vh] mx-auto w-auto object-contain"
            />
            <figcaption className="text-center mt-5 font-display text-3xl">
              {t(visible[index].category)}
            </figcaption>
          </figure>
          <button
            data-lightbox-control
            className="absolute right-4 p-3 rounded-full bg-black/60"
            aria-label={t('Next image')}
            onClick={(e) => {
              e.stopPropagation()
              setIndex((index + 1) % visible.length)
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  )
}
export function BookingForm({ lang }: LocaleProps) {
  const { t, business, services } = locale(lang)
  const [today, setToday] = useState('')
  useEffect(() => {
    const now = new Date()
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10))
  }, [])
  function validate(e: React.InvalidEvent<HTMLFormElement>) {
    const field = e.target
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return
    const message: Record<string, string> = {
      name: 'Please enter your full name.',
      phone: 'Please enter a valid phone number.',
      service: 'Please select a service.',
      date: 'Choose today or a later date.',
    }
    field.setCustomValidity(t(message[field.name]))
  }
  const [selected, setSelected] = useState('')
  const [notice, setNotice] = useState(false)
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service')
    if (slug && services.some((s) => s.slug === slug)) setSelected(slug)
  }, [])
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const service = services.find((s) => s.slug === selected)?.title ?? t('Other enquiry')
    const msg = [
      t('namaste_pandit_ji_i_would_like_to_enquire'),
      t('Name: ') + d.get('name'),
      t('Phone: ') + d.get('phone'),
      t('Service: ') + service,
      t('Preferred date: ') + (d.get('date') || t('Flexible')),
      t('Venue: ') + (d.get('location') || t('To be discussed')),
      t('Requirements: ') + (d.get('message') || t('To be discussed')),
    ].join('\n')
    window.open(
      'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(msg),
      '_blank',
      'noopener,noreferrer',
    )
    setNotice(true)
  }
  return (
    <form
      onInvalid={validate}
      onInput={(event) => {
        const field = event.target
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement)
          field.setCustomValidity('')
      }}
      onSubmit={submit}
      className="bg-white border border-sand p-5 sm:p-9 rounded-xl"
    >
      <h2 className="font-display text-4xl font-semibold">{t('Tell us about your occasion')}</h2>
      <p className="copy mt-2 mb-6">{t('prepare_your_enquiry_and_continue_in_whatsapp_nothing')}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-xs font-semibold">
          {t('Your name *')}
          <input
            className="field mt-2"
            name="name"
            autoComplete="name"
            pattern=".*[^ ]+.*"
            placeholder={t('Full name')}
            required
          />
        </label>
        <label className="text-xs font-semibold">
          {t('Phone number *')}
          <input
            className="field mt-2"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+91"
            pattern="[+]?(?:[ \(\)\-]*[0-9०-९]){7,15}[ \(\)]*"
            required
          />
        </label>
        <label className="sm:col-span-2 text-xs font-semibold">
          {t('Choose service *')}
          <select
            name="service"
            required
            className="field mt-2"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">{t('Select your service')}</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">{t('Other enquiry')}</option>
          </select>
        </label>
        <label className="text-xs font-semibold">
          {t('Preferred date')}
          <input type="date" className="field mt-2" name="date" min={today} />
        </label>
        <label className="text-xs font-semibold">
          {t('Puja location')}
          <input className="field mt-2" name="location" placeholder={t('Area / venue')} />
        </label>
        <label className="sm:col-span-2 text-xs font-semibold">
          {t('Additional requirements')}
          <textarea
            className="field mt-2"
            name="message"
            rows={4}
            placeholder={t('share_any_family_customs_or_special_requests')}
          />
        </label>
      </div>
      <button className="btn w-full mt-6" type="submit">
        <MessageCircle size={18} /> {t('Continue on WhatsApp')} <ArrowUpRight size={16} />
      </button>
      {notice && (
        <p role="status" className="mt-4 text-sm text-wine">
          {t('your_enquiry_draft_is_ready_please_check_whatsapp')}
        </p>
      )}
      <p className="text-xs text-muted mt-4">
        {t('Prefer speaking directly?')}{' '}
        <a className="underline text-wine" href={'tel:' + business.dial}>
          <Phone size={12} className="inline" /> {business.phone}
        </a>
      </p>
    </form>
  )
}
