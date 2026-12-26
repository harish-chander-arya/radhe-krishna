import View from '@/components/pages/gallery'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/gallery/')
export default function Page() {
  return <View lang="hi" />
}
