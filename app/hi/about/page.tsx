import View from '@/components/pages/about'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/about/')
export default function Page() {
  return <View lang="hi" />
}
