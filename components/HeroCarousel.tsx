'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import styles from './HeroCarousel.module.css'

const slides = [
  {
    eyebrow: 'Authentic Vedic Rituals',
    title: 'Sacred Traditions.', accent: 'Meaningful Beginnings.',
    description: 'Experience authentic Vedic rituals and personalized spiritual guidance with Pandit Radhe Krishna Shastri.',
    primary: ['Explore Puja Services', '/services/'],
    image: 'hero',
  },
  {
    eyebrow: 'Sacred Wedding Ceremonies',
    title: 'Two Souls.', accent: 'One Sacred Journey.',
    description: 'Celebrate your special day with traditional Vedic wedding rituals and sacred blessings.',
    primary: ['Book Vivah Puja', '/booking/?service=vivah-sanskar'],
    image: 'wedding',
  },
  {
    eyebrow: 'Auspicious new beginnings',
    title: 'A New Home.', accent: 'A Blessed Beginning.',
    description: 'Welcome your new home with traditional Griha Pravesh rituals and sacred prayers.',
    primary: ['Book Griha Pravesh', '/booking/?service=griha-pravesh'],
    image: 'home',
  },
  {
    eyebrow: 'Ancient Vedic Wisdom',
    title: 'Discover Your Path', accent: 'Through Vedic Wisdom.',
    description: 'Explore Kundali analysis, marriage compatibility, Muhurat selection and personalized astrology consultations.',
    primary: ['Book Astrology Consultation', '/booking/?service=kundali-analysis'],
    image: 'astrology',
  },
] as const

export default function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [hover, setHover] = useState(false)
  const [focused, setFocused] = useState(false)
  const touch = useRef<{ x: number, y: number } | null>(null)
  const stopped = paused || hover || focused || reduced
  const move = (step: number) => setActive(i => (i + step + slides.length) % slides.length)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  return (
    <section className={styles.hero}
      aria-label="Featured services" aria-roledescription="carousel"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true) }}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
      onKeyDown={e => {
        if (e.altKey || e.metaKey || e.ctrlKey) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          if (e.target instanceof HTMLAnchorElement) e.currentTarget.querySelector<HTMLButtonElement>('button[aria-label="Next slide"]')?.focus()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={({ touches }) => {
        touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
      }}
      onTouchCancel={() => { touch.current = null }}
      onTouchEnd={({ changedTouches }) => {
        if (!touch.current) return
        const dx = changedTouches[0].clientX - touch.current.x
        const dy = changedTouches[0].clientY - touch.current.y
        touch.current = null
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
      }}>
      <link rel="preload" as="image" href="/images/hero.webp" media="(max-width: 639px)" />
      <link rel="preload" as="image" href="/images/banner-hero.webp" media="(min-width: 640px)" />
      {slides.map(({ image }, i) => (
        <picture key={image} className={styles.frame} aria-hidden={active !== i}>
          <source media="(max-width: 639px)" srcSet={i === 0 ? '/images/hero.webp' : '/images/banner-' + image + '-mobile.webp'} />
          <img src={'/images/banner-' + image + '.webp'} alt="" decoding="async"
            fetchPriority={i === 0 ? 'high' : 'low'} />
        </picture>
      ))}
      <div className={styles.shade} />
      <div className={'shell ' + styles.layout}>
        <div className="grid items-center" aria-live={stopped ? 'polite' : 'off'}>
          {slides.map((slide, i) => (
            <div key={slide.image} className={styles.copy} inert={active !== i}
              role="group" aria-roledescription="slide" aria-label={i + 1 + ' of ' + slides.length}>
              <p className={styles.label}>{slide.eyebrow}</p>
              <h1 className="font-display font-semibold">
                <span>{slide.title}</span>{' '}
                <em>{slide.accent}</em>
              </h1>
              <p className={styles.description}>{slide.description}</p>
              <div className={styles.actions}>
                <Link href={slide.primary[1]}>{slide.primary[0]} <ArrowUpRight size={17}/></Link>
                {i === 0 && <Link href="/astrology/">Consult Pandit Ji <ArrowRight size={16}/></Link>}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.controls} role="group" aria-label="Slide controls">
          <span className="tabular-nums tracking-widest" aria-hidden="true">
            0{active + 1} <span className="opacity-60">/ 04</span>
          </span>
          <div className={styles.tracks}>
            {slides.map((slide, i) => (
              <button key={slide.image} aria-current={active === i || undefined}
                aria-label={'Show ' + slide.eyebrow} onClick={() => setActive(i)}>
                <span>{active === i && <i style={{ animationPlayState: stopped ? 'paused' : 'running' }}
                  onAnimationEnd={() => move(1)} />}</span>
              </button>
            ))}
          </div>
          <button className="motion-reduce:hidden" aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
            onClick={() => setPaused(p => !p)}>
            {paused ? <Play size={15}/> : <Pause size={15}/>}
          </button>
          <button className={styles.arrow} aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft size={19}/></button>
          <button className={styles.arrow} aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={19}/></button>
        </div>
      </div>
    </section>
  )
}
