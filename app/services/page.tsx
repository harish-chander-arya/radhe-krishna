import type {Metadata} from 'next';
import {PageHero,CTA} from '@/components/ui';
import {ServiceDirectory} from '@/components/interactive';
export const metadata:Metadata={title:'Puja Services'};
export default function Page(){return <><PageHero label="Our services" title="Sacred rituals for every occasion." description="Browse traditional Hindu ceremonies and astrology consultations. Enquire about availability, fees and specific ritual arrangements." image="havan"/><section className="section"><div className="shell"><ServiceDirectory/></div></section><CTA/></>}
