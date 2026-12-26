import {Star,ArrowUpRight} from 'lucide-react';
import type {Metadata} from 'next';
import {business} from '@/lib/data';
import {PageHero,CTA} from '@/components/ui';
export const metadata:Metadata={title:'Customer Reviews'};
export default function Page(){return <><PageHero label="Reviews" title="Devotion shared by families." description="Read genuine customer feedback directly on the business’s Justdial profile."/><section className="section"><div className="shell"><div className="max-w-xl mx-auto text-center border border-sand p-10 sm:p-16 bg-white/60 rounded-xl"><div className="flex gap-1 justify-center text-gold">{Array.from({length:5},(_,i)=><Star key={i} fill="currentColor"/>)}</div><p className="font-display text-8xl text-wine mt-4">4.9/5</p><p className="copy mt-3">Previously listed Justdial rating. Check the profile for current ratings and reviews.</p><a href={business.justdial} className="btn mt-6" target="_blank" rel="noreferrer">Read reviews on Justdial <ArrowUpRight size={16}/></a></div></div></section><CTA/></>}
