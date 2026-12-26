import View from '@/components/pages/faq'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/faq/')
export default function Page() {
  return <View lang="hi" />
}
