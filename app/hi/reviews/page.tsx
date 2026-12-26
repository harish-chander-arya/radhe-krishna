import View from '@/components/pages/reviews'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/reviews/')
export default function Page() {
  return <View lang="hi" />
}
