'use client'
import { locale, type LocaleProps } from '@/lib/i18n'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowUpRight, Phone, Mail, MapPin, Menu, X, MessageCircle, ArrowRight } from 'lucide-react'

import { whatsappEnquiry } from '@/lib/data'
import LanguageSwitch from './LanguageSwitch'
const navLinks = (t: (key: string) => string) => [
  [t('Home'), '/'],
  [t('About'), '/about/'],
  [t('Puja Services'), '/services/'],
  [t('Astrology'), '/astrology/'],
  [t('Gallery'), '/gallery/'],
  [t('Contact'), '/contact/'],
]
export function Header({ lang }: LocaleProps) {
  const { t, url, business } = locale(lang)
  const [open, setOpen] = useState(false)
  const path = usePathname().replace(/^\/hi(?=\/|$)/, '') || '/'
  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-lg border-b border-sand">
      <div className="hidden sm:block bg-night text-paper">
        <div className="shell flex justify-between items-center py-2 text-[11px] tracking-wide">
          <span className="flex gap-2 items-center">
            <MapPin size={13} className="text-[#d9b578]" />
            {business.area}
            {t(', West Bengal')}
          </span>
          <div className="flex items-center gap-4">
            <a href={business.emailUrl} aria-label={t('Email')} className="hover:text-gold">
              <Mail size={15} />
            </a>
            <a href={business.whatsappUrl} aria-label={t('WhatsApp')} className="hover:text-gold">
              <MessageCircle size={15} />
            </a>
            <a className="flex gap-2 items-center hover:text-[#d9b578]" href={business.phoneUrl}>
              <Phone size={12} />
              {business.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="shell flex h-[82px] items-center justify-between gap-2">
        <Link href={url('/')} onClick={() => setOpen(false)} aria-label={t('Home')}>
          <img
            src="/images/logo-transparent.png"
            alt={business.name}
            className="w-auto sm:w-[130px] h-[68px] object-contain"
          />
        </Link>
        <nav className="hidden xl:flex items-center gap-5" aria-label={t('Main navigation')}>
          {navLinks(t).map(([label, href]) => (
            <Link
              key={href}
              href={url(href)}
              aria-current={(href === '/' ? path === '/' : path.startsWith(href)) ? 'page' : undefined}
              className={
                'text-[13px] font-semibold hover:text-wine ' +
                ((href === '/' ? path === '/' : path.startsWith(href))
                  ? 'text-wine border-b border-wine pb-1'
                  : 'text-ink')
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <LanguageSwitch lang={lang} />
        <Link className="btn hidden sm:inline-flex !py-3 !min-h-[44px]" href={url('/booking/')}>
          {t('Book your puja')} <ArrowUpRight size={16} />
        </Link>
        <button
          aria-label={open ? t('Close menu') : t('Open menu')}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="p-3 xl:hidden border border-transparent rounded-full bg-wine text-white transition-colors hover:bg-[#522027]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav
          aria-label={t('Mobile navigation')}
          className="xl:hidden shell pb-5 grid gap-1 border-t border-sand pt-2 max-h-[70svh] overflow-auto"
        >
          <LanguageSwitch lang={lang} />
          {navLinks(t).map(([label, href]) => (
            <Link
              key={href}
              href={url(href)}
              className="py-3 border-b border-sand font-semibold"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link href={url('/booking/')} className="btn mt-2" onClick={() => setOpen(false)}>
            {t('Book your puja')} <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  )
}
export function Footer({ lang }: LocaleProps) {
  const { t, url, business, services } = locale(lang)
  return (
    <>
      <footer className="bg-night text-paper pt-16 pb-24 md:pb-10">
        <div className="shell">
          <div className="flex flex-col sm:flex-row justify-between gap-8 pb-10 border-b border-white/15">
            <div className="max-w-xl">
              <p className="font-display text-5xl sm:text-6xl leading-none">
                {t('Where faith meets')} <em className="text-[#d9b578]">{t('sacred traditions.')}</em>
              </p>
              <p className="text-white/60 text-sm mt-4 leading-relaxed">
                {t('traditional_vedic_rituals_and_spiritual_guidance_in_kolkata')}
              </p>
            </div>
            <Link
              href={url('/booking/')}
              className="btn bg-[#e2bc80] !text-night hover:!bg-[#f0d4aa] self-start sm:self-end"
            >
              {t('Plan your ceremony')} <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-8 py-12">
            <div className="col-span-2 xl:col-span-1">
              <div className="p-3 w-56 max-w-full">
                <img src="/images/logo-transparent.png" alt={business.name} />
              </div>
              <p className="text-xs text-white/55 mt-4">{t('Hindu Priest & Vedic Astrologer')}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-5">{t('Explore')}</h3>
              {navLinks(t).map(([label, href]) => (
                <Link
                  className="block text-sm text-white/65 hover:text-white mb-3"
                  key={href}
                  href={url(href)}
                >
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <h3 className="font-semibold mb-5">{t('Popular services')}</h3>
              {['vivah-sanskar', 'griha-pravesh', 'rudrabhishek', 'satyanarayan', 'havan-yagya'].map(
                (slug, i) => (
                  <Link
                    className="block text-sm text-white/65 hover:text-white mb-3"
                    key={slug}
                    href={url('/services/' + slug + '/')}
                  >
                    {services.find((item) => item.slug === slug)?.title}
                  </Link>
                ),
              )}
              <Link className="text-sm text-white/65 hover:text-white" href={url('/faq/')}>
                {t('FAQs')}
              </Link>
            </div>
            <div className="col-span-2 xl:col-span-1">
              <h3 className="font-semibold mb-5">{t('Contact')}</h3>
              <a
                className="text-sm block text-white/65 hover:text-white mb-3"
                href={business.phoneUrl}
              >
                {business.phone}
              </a>
              <a href={business.whatsappUrl} className="text-sm block text-white/65 hover:text-white mb-3">
                {t('WhatsApp')} {business.whatsapp}
              </a>
              <a href={business.emailUrl} className="text-sm block text-white/65 hover:text-white mb-3 break-all">
                {business.email}
              </a>
              <a
                className="text-sm block text-white/65 hover:text-white leading-relaxed"
                href={business.map}
                target="_blank"
                rel="noreferrer"
              >
                {business.address}
              </a>
              <a
                className="text-sm block text-white/65 hover:text-white mt-3"
                href={business.justdial}
                target="_blank"
                rel="noreferrer"
              >
                {t('View Justdial listing')} <ArrowUpRight size={12} className="inline" />
              </a>
            </div>
          </div>
          <div className="border-t border-white/15 pt-5 text-[11px] text-white/50 flex flex-wrap gap-4 justify-between">
            <span>
              © {new Date().getFullYear()} {business.name}
            </span>
            <div className="flex gap-4">
              <Link href={url('/privacy/')}>{t('Privacy')}</Link>
              <Link href={url('/terms/')}>{t('Terms')}</Link>
              <Link href={url('/reviews/')}>{t('Reviews')}</Link>
            </div>
          </div>
        </div>
      </footer>
      <a
        href={whatsappEnquiry(t('namaste_i_would_like_to_enquire_about_puja'))}
        target="_blank"
        rel="noreferrer"
        className="hidden md:flex fixed right-6 bottom-6 z-40 rounded-full bg-[#167346] text-white h-14 w-14 items-center justify-center shadow-lg hover:scale-105 transition"
        aria-label={t('Enquire on WhatsApp')}
      >
        <MessageCircle size={26} />
      </a>
      <div className="md:hidden fixed bottom-0 z-40 left-0 right-0 bg-paper border-t border-sand px-4 py-2 flex gap-3">
        <a href={business.phoneUrl} className="btn-outline flex-1 !py-2">
          <Phone size={16} /> {t('Call now')}
        </a>
        <Link href={url('/booking/')} className="btn flex-1 !py-2">
          {t('Book puja')} <ArrowUpRight size={16} />
        </Link>
      </div>
    </>
  )
}
