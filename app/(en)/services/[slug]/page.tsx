import View from '@/components/pages/service'
import { pageMetadata } from '@/lib/i18n/seo'
import { services } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata('en', '/services/', (await params).slug)
}
export default async function Page({ params }: Props) {
  return <View lang="en" slug={(await params).slug} />
}
