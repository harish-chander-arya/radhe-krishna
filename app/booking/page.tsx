import type {Metadata} from 'next';
import {PageHero,ContactInfo,FAQ} from '@/components/ui';
import {BookingForm} from '@/components/interactive';
export const metadata:Metadata={title:'Book a Puja'};
export default function Page(){return <><PageHero label="Booking enquiry" title="Make your next beginning meaningful." description="Share a few details to discuss availability and ceremony arrangements. No payment is collected on this site."/><section className="section"><div className="shell grid lg:grid-cols-[1.2fr_.8fr] gap-10 lg:gap-20"><BookingForm/><div><ContactInfo/><h2 className="font-display text-4xl font-semibold mt-10 mb-5">Before you book</h2><FAQ limit={3}/></div></div></section></>}
