import Link from 'next/link';
import {ArrowUpRight, BookOpen, HeartHandshake, Landmark, Users} from 'lucide-react';
import type {Metadata} from 'next';
import {PageHero,Photo,Title,BookingSteps,CTA} from '@/components/ui';
import {business} from '@/lib/data';

export const metadata:Metadata={
  title:'About Pandit Ji',
  description:'Learn about Pandit Radhe Krishna Shastri, his Vedic puja practice, astrological consultations and approach to serving families in Kolkata.'
};

const values=[
  {
    Icon:HeartHandshake,
    title:'Care for every family',
    text:'Every ceremony begins with listening to your family’s customs, expectations and practical needs.'
  },
  {
    Icon:BookOpen,
    title:'Grounded in tradition',
    text:'Prayers and rituals draw upon Hindu traditions, Vedic mantras and established ceremonial practices.'
  },
  {
    Icon:Users,
    title:'Personal attention',
    text:'Discuss the format, language, venue and duration so that the occasion feels meaningful and organised.'
  },
  {
    Icon:Landmark,
    title:'Clear arrangements',
    text:'Fees, puja materials and venue requirements are confirmed directly before an appointment is booked.'
  }
];

export default function Page(){
  return <>
    <PageHero
      label="About us"
      title="Tradition, devotion & personal care."
      description="Serving families in Kolkata with traditional Hindu rituals and thoughtful Vedic spiritual guidance."
      image="ritual"
    />

    <section className="section">
      <div className="shell grid lg:grid-cols-[1.08fr_.92fr] gap-12 lg:gap-20 items-center">
        <div>
          <Title label="Meet Pandit Ji" title="A sacred practice rooted in reverence."/>
          <p className="copy mt-6">
            Pandit Radhe Krishna Shastri is a Hindu priest and astrologer based in New Town, Kolkata.
            His practice brings together traditional religious ceremonies, Vedic mantras and personal
            spiritual guidance.
          </p>
          <p className="copy mt-4">
            From life ceremonies and home pujas to havans and astrological consultations, the focus is
            always on preparation, clear communication and respect for the traditions of each family.
          </p>
          <div className="mt-8 border-l-2 border-gold pl-5">
            <p className="font-display text-2xl font-semibold text-wine">A meaningful ritual begins with preparation and personal attention.</p>
          </div>
        </div>
        <div className="relative h-[420px] sm:h-[520px] pr-8 sm:pr-12 pb-8">
          <div className="absolute inset-y-0 right-0 w-[86%] rounded-t-[140px] overflow-hidden">
            <Photo name="hero" alt="Illustrative Vedic ritual performed in a temple setting"/>
          </div>
          <div className="absolute left-0 bottom-0 w-[180px] sm:w-[210px] rounded-br-[70px] bg-wine text-paper p-6 sm:p-8 shadow-xl">
            <p className="eyebrow !text-[#e2bc80] !text-[9px] mb-3">Based in</p>
            <p className="font-display text-3xl sm:text-4xl font-semibold leading-none">New Town<br/>Kolkata</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section bg-[#f0e9dc]">
      <div className="shell">
        <Title label="Our approach" title="Tradition with thoughtful attention."/>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px mt-10 bg-sand border border-sand">
          {values.map(({Icon,title,text})=>(
            <article key={title} className="bg-[#f7f2e7] p-7 sm:p-8">
              <Icon size={34} strokeWidth={1.25} className="text-wine"/>
              <h3 className="font-display text-[30px] font-semibold leading-none mt-8">{title}</h3>
              <p className="copy mt-4 !text-sm">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="shell grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-24 items-center">
        <div className="relative h-[350px] sm:h-[460px] overflow-hidden rounded-t-[120px] rounded-br-[8px]">
          <Photo name="satyanarayan" alt="Illustrative Satyanarayan puja altar"/>
        </div>
        <div>
          <Title label="How we serve" title="The right rituals for your occasion."/>
          <p className="copy mt-6">
            The practice supports family celebrations, devotional worship, sacred home rituals and
            traditional astrological discussions. Each request is understood individually before
            arrangements are confirmed.
          </p>
          <div className="mt-7 grid sm:grid-cols-2 border-y border-sand">
            {[
              ['Life ceremonies','Weddings, naming and ancestral rites'],
              ['Home & family','Housewarming, Vastu and special pujas'],
              ['Devotional worship','Havan, Shiva, Durga and Vishnu pujas'],
              ['Astrology','Kundali, muhurat, Vastu and numerology']
            ].map(([name,detail],i)=>(
              <div key={name} className={'py-5 pr-5 '+(i%2?'sm:border-l sm:border-sand sm:pl-5':'')}>
                <p className="font-semibold text-wine">{name}</p>
                <p className="text-xs text-muted mt-1 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
          <Link href="/services/" className="textlink mt-7">
            Explore puja services <ArrowUpRight size={16}/>
          </Link>
        </div>
      </div>
    </section>

    <section className="section bg-[#f0e9dc]">
      <div className="shell">
        <div className="mb-10">
          <Title label="Planning together" title="A ceremony made personal."/>
        </div>
        <BookingSteps/>
      </div>
    </section>

    <section className="section">
      <div className="shell flex flex-col sm:flex-row gap-8 justify-between items-start sm:items-center border-b border-sand pb-12">
        <div>
          <p className="eyebrow mb-4">Visit or enquire</p>
          <p className="font-display text-4xl sm:text-5xl font-semibold leading-tight">New Town, Kolkata</p>
          <p className="copy mt-3">{business.address}</p>
        </div>
        <Link href="/contact/" className="btn">
          Contact Pandit Ji <ArrowUpRight size={17}/>
        </Link>
      </div>
    </section>

    <CTA/>
  </>;
}
