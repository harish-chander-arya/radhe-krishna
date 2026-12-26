'use client'
import { useEffect, useState } from 'react'
import SiteLayout from '@/components/SiteLayout'
import MissingPage from '@/components/MissingPage'

export default function NotFound() {
  const [lang, setLang] = useState<'en' | 'hi'>('en')
  useEffect(() => {
    if (location.pathname.startsWith('/hi/')) setLang('hi')
  }, [])
  return (
    <SiteLayout lang={lang}>
      <MissingPage lang={lang} />
    </SiteLayout>
  )
}
