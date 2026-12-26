import View from '@/components/pages/home'
import { pageMetadata } from '@/lib/i18n/seo'

export const metadata = pageMetadata('hi', '/')
export default function Page() {
  return <View lang="hi" />
}
