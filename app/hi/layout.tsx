import SiteLayout from '@/components/SiteLayout'

export default function Layout({ children }: React.PropsWithChildren) {
  return <SiteLayout lang="hi">{children}</SiteLayout>
}
