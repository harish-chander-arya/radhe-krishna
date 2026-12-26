import type {Metadata} from 'next';
import {PageHero,CTA} from '@/components/ui';
import {GalleryGrid} from '@/components/interactive';
export const metadata:Metadata={title:'Gallery'};
export default function Page(){return <><PageHero label="Gallery" title="Glimpses of devotion." description="Explore visual inspiration from Hindu rituals, weddings, sacred fire ceremonies and Vedic traditions." image="wedding"/><section className="section"><div className="shell"><p className="text-sm text-muted mb-5">Images are illustrative, AI-generated devotional photographs, not documented client events.</p><GalleryGrid/></div></section><CTA/></>}
