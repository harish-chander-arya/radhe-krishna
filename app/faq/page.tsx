import type {Metadata} from 'next';
import {PageHero,FAQ,CTA} from '@/components/ui';
export const metadata:Metadata={title:'Frequently Asked Questions'};
export default function Page(){return <><PageHero label="FAQs" title="Your questions, answered." description="Find helpful information about booking a traditional puja or astrology consultation."/><section className="section"><div className="shell max-w-4xl"><FAQ/></div></section><CTA/></>}
