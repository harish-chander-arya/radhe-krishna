'use client'
import { locale, type LocaleProps } from '@/lib/i18n'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import styles from './HeroCarousel.module.css'

const getSlides = (t: (key: string) => string) =>
  [
    {
      eyebrow: t('Authentic Vedic Rituals'),
      title: t('Sacred Traditions.'),
      accent: t('Meaningful Beginnings.'),
      description: t('experience_authentic_vedic_rituals_and_personalized_spiritual_guidance'),
      primary: [t('Explore Puja Services'), '/services/'],
      image: 'hero',
    },
    {
      eyebrow: t('Sacred Wedding Ceremonies'),
      title: t('Two Souls.'),
      accent: t('One Sacred Journey.'),
      description: t('celebrate_your_special_day_with_traditional_vedic_wedding'),
      primary: [t('Book Vivah Puja'), '/booking/?service=vivah-sanskar'],
      image: 'wedding',
    },
    {
      eyebrow: t('Auspicious new beginnings'),
      title: t('A New Home.'),
      accent: t('A Blessed Beginning.'),
      description: t('welcome_your_new_home_with_traditional_griha_pravesh'),
      primary: [t('Book Griha Pravesh'), '/booking/?service=griha-pravesh'],
      image: 'home',
    },
    {
      eyebrow: t('Ancient Vedic Wisdom'),
      title: t('Discover Your Path'),
      accent: t('Through Vedic Wisdom.'),
      description: t('explore_kundali_analysis_marriage_compatibility_muhurat_selection_and'),
      primary: [t('Book Astrology Consultation'), '/booking/?service=kundali-analysis'],
      image: 'astrology',
    },
  ] as const

export default function HeroCarousel({ lang }: LocaleProps) {
  const { t, url } = locale(lang)
  const slides = getSlides(t)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const stopped = paused || hover || focused || reduced
  const move = (step: number) => setActive((i) => (i + step + slides.length) % slides.length)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return (
    <section
      className={styles.hero}
      aria-label={t('Featured services')}
      aria-roledescription={t('carousel')}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHover(true)
      }}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      }}
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          if (e.target instanceof HTMLAnchorElement)
            e.currentTarget.querySelector<HTMLButtonElement>('button[data-next]')?.focus()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={({ touches }) => {
        touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
      }}
      onTouchCancel={() => {
        touch.current = null
      }}
      onTouchEnd={({ changedTouches }) => {
        if (!touch.current) return
        const dx = changedTouches[0].clientX - touch.current.x
        const dy = changedTouches[0].clientY - touch.current.y
        touch.current = null
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
      }}
    >
      <link rel="preload" as="image" href="/images/hero.webp" media="(max-width: 639px)" />
      <link rel="preload" as="image" href="/images/banner-hero.webp" media="(min-width: 640px)" />
      {slides.map(({ image }, i) => (
        <picture key={image} className={styles.frame} aria-hidden={active !== i}>
          <source
            media="(max-width: 639px)"
            srcSet={i === 0 ? '/images/hero.webp' : '/images/banner-' + image + '-mobile.webp'}
          />
          <img
            src={'/images/banner-' + image + '.webp'}
            alt={slides[i].eyebrow}
            decoding="async"
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        </picture>
      ))}
      <div className={styles.shade} />
      <div className={'shell ' + styles.layout}>
        <div className="grid items-center" aria-live={stopped ? 'polite' : 'off'}>
          {slides.map((slide, i) => (
            <div
              key={slide.image}
              className={styles.copy}
              inert={active !== i}
              role="group"
              aria-roledescription={t('slide')}
              aria-label={
                lang === 'hi' ? slides.length + ' में से ' + (i + 1) : i + 1 + ' of ' + slides.length
              }
            >
              <p className={styles.label}>{slide.eyebrow}</p>
              <h1 className="font-display font-semibold">
                <span>{slide.title}</span> <em>{slide.accent}</em>
              </h1>
              <p className={styles.description}>{slide.description}</p>
              <div className={styles.actions}>
                <Link href={url(slide.primary[1])}>
                  {slide.primary[0]} <ArrowUpRight size={17} />
                </Link>
                {i === 0 && (
                  <Link href={url('/astrology/')}>
                    {t('Consult Pandit Ji')} <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.controls} role="group" aria-label={t('Slide controls')}>
          <span className="tabular-nums tracking-widest" aria-hidden="true">
            0{active + 1} <span className="opacity-60">/ 04</span>
          </span>
          <div className={styles.tracks}>
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                aria-current={active === i || undefined}
                aria-label={t('Show ') + slide.eyebrow}
                onClick={() => setActive(i)}
              >
                <span>
                  {active === i && (
                    <i
                      style={{ animationPlayState: stopped ? 'paused' : 'running' }}
                      onAnimationEnd={() => move(1)}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            className="motion-reduce:hidden"
            aria-label={paused ? t('Resume autoplay') : t('Pause autoplay')}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button className={styles.arrow} aria-label={t('Previous slide')} onClick={() => move(-1)}>
            <ArrowLeft size={19} />
          </button>
          <button
            data-next
            className={styles.arrow}
            aria-label={t('Next slide')}
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  )
}
