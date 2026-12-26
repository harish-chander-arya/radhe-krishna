import { locale, type LocaleProps } from '@/lib/i18n'
import { PageHero, CTA } from '@/components/ui'
import { GalleryGrid } from '@/components/interactive'

export default function Page({ lang }: LocaleProps) {
  const { t } = locale(lang)
  return (
    <>
      <PageHero
        lang={lang}
        label={t('Gallery')}
        title={t('Glimpses of devotion.')}
        description={t('explore_visual_inspiration_from_hindu_rituals_weddings_sacred')}
        image="wedding"
      />
      <section className="section">
        <div className="shell">
          <p className="text-sm text-muted mb-5">
            {t('images_are_illustrative_aigenerated_devotional_photographs_not_documented')}
          </p>
          <GalleryGrid lang={lang} />
        </div>
      </section>
      <CTA lang={lang} />
    </>
  )
}
