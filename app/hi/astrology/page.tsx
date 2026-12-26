import View from '@/components/pages/astrology'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/astrology/')
export default function Page() {
  return <View lang="hi" />
}
