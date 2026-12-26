import type {Metadata} from 'next';
import {PageHero,ContactInfo,Title} from '@/components/ui';
import {BookingForm} from '@/components/interactive';
export const metadata:Metadata={title:'Contact Us'};
export default function Page(){return <><PageHero label="Contact" title="Let’s plan your sacred occasion." description="Discuss your preferred puja, date and location with Pandit Ji."/><section className="section"><div className="shell grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-20"><div><Title title="Connect with us."/><div className="mt-8"><ContactInfo/></div></div><BookingForm/></div></section></>}
