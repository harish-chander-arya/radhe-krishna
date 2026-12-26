const phone = '+91 99039 92301'
const whatsapp = '+91 93303 45457'
const email = 'akhileshmishra0207@gmail.com'
const dial = phone.replaceAll(' ', '')
const whatsappUrl = 'https://wa.me/' + whatsapp.replace(/\D/g, '')

export function whatsappEnquiry(message: string) {
  return whatsappUrl + '?text=' + encodeURIComponent(message)
}

export const business = {
  name: 'Pandit Radhe Krishna Shastri',
  phone, dial, whatsapp, whatsappUrl, email,
  phoneUrl: 'tel:' + dial,
  emailUrl: 'mailto:' + email,
  address: 'Block AB/155, Ghuni Action Area 1A, Near BY Business Club, Mahisbathan Road, New Town Action Area 1, Kolkata-700156, West Bengal',
  area: 'Ghuni, New Town Action Area 1, Kolkata',
  justdial: 'https://www.justdial.com/Kolkata/Pandit-Akhilesh-Radhe-Krishna-Shastri-Near-By-Business-Club-New-Town-Action-Area-1/033PXX33-XX33-210719095658-P4W7_BZDET/service-catalog-astrology-consultation-fee?via=scode#comHead',
  map: 'https://www.google.com/maps/search/?api=1&query=Block+AB%2F155%2C+Ghuni+Action+Area+1A%2C+Near+BY+Business+Club%2C+Mahisbathan+Road%2C+New+Town+Action+Area+1%2C+Kolkata-700156%2C+West+Bengal',
};
export const categories = ['All services', 'Life ceremonies', 'Home & family', 'Devotional pujas', 'Astrology & remedies'] as const;
export type Category = typeof categories[number];
export type Service = { slug: string; title: string; category: Exclude<Category, 'All services'>; image: string; description: string; details: string; includes: string[]; imageAlt?: string };
const s = (slug: string, title: string, category: Service['category'], image: string, description: string, details: string, includes: string[]): Service => ({ slug, title, category, image, description, details, includes });
export const services: Service[] = [
  s('vivah-sanskar', 'Vivah Sanskar', 'Life ceremonies', 'wedding', 'Celebrate the sacred union of two souls with traditional Hindu wedding rituals.', 'A wedding is a meaningful transition for two families. Discuss your family customs, wedding itinerary and ceremony language with Pandit Ji before the occasion.', ['Ganesh invocation and sankalp', 'Sacred fire and traditional wedding mantras', 'Pheras and blessings according to family customs']),
  s('griha-pravesh', 'Griha Pravesh Puja', 'Home & family', 'home', 'Welcome a new home with prayers for harmony and an auspicious beginning.', 'Mark the first entry into your new home with prayers and sacred offerings. The ceremony may be adapted to the property, family tradition and chosen date.', ['Kalash sthapana', 'Ganesh puja and house blessing', 'Havan when appropriate']),
  s('satyanarayan', 'Satyanarayan Puja', 'Devotional pujas', 'satyanarayan', 'Honour Lord Vishnu through devotional worship and the sacred katha.', 'A cherished household observance, Satyanarayan Puja brings families together in gratitude. Discuss the desired format and offerings in advance.', ['Traditional puja and sankalp', 'Satyanarayan Katha', 'Aarti and prasad']),
  s('rudrabhishek', 'Rudrabhishek Puja', 'Devotional pujas', 'shiva', 'Devotional worship of Lord Shiva with sacred offerings and Vedic chanting.', 'Rudrabhishek is performed by offering sacred substances to the Shiva lingam along with traditional mantras. The format and duration depend on your requirements.', ['Shiva worship and abhishek', 'Traditional mantra recitation', 'Aarti and concluding prayers']),
  s('havan-yagya', 'Havan & Yagya', 'Devotional pujas', 'havan', 'Sacred fire rituals for prayer, reflection and auspicious occasions.', 'A havan centres on offerings into the sacred fire accompanied by mantras. Suitable arrangements for ventilation and fire safety should be confirmed at your venue.', ['Sankalp and sacred fire preparation', 'Mantras and ritual offerings', 'Purnahuti and blessings']),
  {
    slug: 'mahamrityunjaya-jaap', title: 'Mahamrityunjaya Jaap', category: 'Devotional pujas',
    image: 'shiva', imageAlt: 'Milk offered over a Shiva lingam with bilva leaves and marigolds',
    description: 'Devotional chanting of the sacred Mahamrityunjaya Mantra dedicated to Lord Shiva, with prayers for spiritual peace, strength and well-being.',
    details: 'The Mahamrityunjaya Mantra honours Lord Shiva. Families may dedicate the jaap to a loved one or come together in prayer during a difficult time. The ceremony begins with a sankalp, a statement of the intention behind the prayer. After Shiva puja, the mantra is repeated according to the agreed count. Pandit Ji can explain when family members may join the chanting and how to prepare for the closing prayers. This spiritual practice does not replace medical care.',
    includes: ['The intention of the prayer and the names to include in the sankalp', 'Shiva puja, offerings and the number of mantra repetitions', 'Family participation, timing and concluding prayers'],
  },
  {
    slug: 'shat-chandi-puja', title: 'Shat Chandi Puja', category: 'Devotional pujas',
    image: 'shat-chandi', imageAlt: 'An open prayer book, hibiscus and a lit diya before an image of Goddess Durga',
    description: 'A traditional ceremony honouring Goddess Durga through recitations of the Durga Saptashati, Vedic mantras and devotional offerings.',
    details: 'In Shat Chandi Puja, devotees honour Goddess Durga as a source of courage and divine strength. The observance centres on one hundred readings of the Durga Saptashati. Pandit Ji can help you plan the recitations across sessions, arrange the worship space and decide when the family will participate. The ceremony opens with a sankalp and worship of the Goddess. Discuss the offerings, concluding aarti and any havan in advance.',
    includes: ['Sankalp and preparation of the altar for Goddess Durga', 'Schedule for the Durga Saptashati readings and Vedic chanting', 'Flowers, bhog, aarti and arrangements for a concluding havan, if requested'],
  },
  {
    slug: 'nav-chandi-puja', title: 'Nav Chandi Puja', category: 'Devotional pujas',
    image: 'durga', imageAlt: 'Goddess Durga wearing an ornate crown at a traditional puja altar',
    description: 'A traditional ceremony dedicated to the nine forms of Goddess Durga, with sacred chanting, worship and devotional offerings.',
    details: 'Nav Chandi Puja honours the nine forms of Goddess Durga, together known as Navadurga. Families gather to express gratitude and pray for courage and wisdom. After the sankalp, Pandit Ji leads the invocation of the Goddess, mantra recitation and offerings of flowers and bhog. You can discuss the sequence of readings, the role of family members and the closing aarti according to your family tradition.',
    includes: ['Sankalp and invocation of the nine forms of Durga', 'Devotional readings, mantras and offerings for the altar', 'Participation in the aarti and distribution of prasad'],
  },
  s('navagraha-shanti', 'Navagraha Shanti Puja', 'Astrology & remedies', 'astrology', 'Traditional worship of the nine celestial influences in Vedic astrology.', 'Discuss the traditional significance of the Navagraha and the ritual format with Pandit Ji. Services are offered as spiritual observances, not guaranteed outcomes.', ['Navagraha invocation', 'Traditional mantras and offerings', 'Concluding blessings']),
  s('vastu-shanti', 'Vastu Shanti Puja', 'Home & family', 'home', 'Traditional prayers for harmony in a home or workplace.', 'Vastu Shanti is a religious ceremony traditionally associated with the built environment. Discuss the premises and family traditions before confirming.', ['Sankalp and Ganesh worship', 'Traditional Vastu prayers', 'Havan as agreed']),
  s('namkaran', 'Namkaran Sanskar', 'Life ceremonies', 'ritual', 'Celebrate your child’s naming ceremony with prayers and family blessings.', 'A traditional Hindu naming ceremony, personalized to family customs and the age of the child.', ['Invocation and blessings', 'Traditional naming ritual', 'Family prayers']),
  s('kaal-sarp-dosh', 'Kaal Sarp Dosh Puja', 'Astrology & remedies', 'astrology', 'Traditional spiritual observance associated with Kaal Sarp Dosh.', 'This ritual is based on Vedic astrological beliefs. Discuss the recommended format before booking; outcomes are not guaranteed.', ['Consultation on traditional observances', 'Sankalp and devotional offerings', 'Concluding prayers']),
  s('manglik-dosh', 'Manglik Dosh Nivaran', 'Astrology & remedies', 'havan', 'Traditional religious rites associated with marital harmony.', 'An optional spiritual observance rooted in astrological tradition. Marriage decisions should reflect the choices and circumstances of the people involved.', ['Discussion of traditional practice', 'Agreed puja and mantras', 'Family blessings']),
  s('durga-puja', 'Durga & Navratri Puja', 'Devotional pujas', 'durga', 'Celebrate devotion to Goddess Durga during Navratri and special occasions.', 'Observe Durga worship with traditional offerings and prayers. Discuss the festival dates and preferred customs.', ['Devi invocation', 'Offerings and devotional mantras', 'Aarti and prasad']),
  s('pitru-dosh', 'Pitru Dosh Puja', 'Astrology & remedies', 'ritual', 'Traditional ancestral prayers in remembrance of departed loved ones.', 'An observance rooted in ancestral remembrance and religious tradition. Confirm the appropriate occasion and family customs with Pandit Ji.', ['Sankalp', 'Traditional ancestral offerings', 'Prayers and remembrance']),
  s('pind-daan', 'Pind Daan', 'Life ceremonies', 'ritual', 'Sacred ancestral rites to honour departed family members.', 'Discuss the timing, venue and customary requirements for this personal family observance.', ['Preparation and sankalp', 'Traditional offerings', 'Concluding prayers']),
  s('home-puja', 'Home & Special Occasion Puja', 'Home & family', 'ritual', 'Personalized puja for family celebrations and auspicious occasions.', 'Plan a meaningful religious observance at home or at your preferred venue. The ceremony can be discussed according to your family customs.', ['Discussion of occasion', 'Traditional worship', 'Aarti and blessings']),
  s('kundali-analysis', 'Kundali Analysis', 'Astrology & remedies', 'astrology', 'Explore the traditional interpretation of your Vedic birth chart.', 'A personal discussion of astrological traditions and birth chart interpretations. Astrology is a belief-based practice and is not a scientific prediction.', ['Birth details discussion', 'Birth chart interpretation', 'Personal questions']),
  s('marriage-compatibility', 'Marriage Compatibility', 'Astrology & remedies', 'wedding', 'Traditional horoscope matching for couples and families.', 'Explore traditional kundali matching alongside your own values, aims and relationship decisions.', ['Birth chart details', 'Traditional matching discussion', 'Questions and guidance']),
  s('muhurat', 'Muhurat Consultation', 'Astrology & remedies', 'astrology', 'Discuss traditionally auspicious dates for important occasions.', 'Explore dates considered auspicious in Vedic tradition and discuss your practical schedule with Pandit Ji.', ['Occasion and preferred dates', 'Traditional calendar discussion', 'Suggested timings']),
  s('vastu-consultation', 'Vastu Consultation', 'Astrology & remedies', 'home', 'Explore traditional Vastu Shastra principles for your space.', 'A belief-based consultation for houses and workplaces. An architect or qualified professional should handle structural or safety decisions.', ['Space details', 'Traditional Vastu discussion', 'Practical questions']),
  s('career-guidance', 'Career Astrology', 'Astrology & remedies', 'astrology', 'Reflect on career-related questions through traditional astrology.', 'A reflective, spiritual discussion; use qualified professional advice and evidence for career decisions.', ['Birth chart discussion', 'Career-related questions', 'Traditional perspectives']),
  s('business-astrology', 'Business Astrology', 'Astrology & remedies', 'astrology', 'Explore traditional astrological perspectives on business life.', 'A belief-based consultation that does not replace professional business, financial or legal advice.', ['Birth details', 'Traditional chart reading', 'Questions and reflection']),
  s('numerology', 'Numerology', 'Astrology & remedies', 'astrology', 'Explore traditional symbolic interpretations of numbers.', 'A reflective consultation rooted in numerological beliefs rather than scientific prediction.', ['Relevant details', 'Traditional interpretations', 'Questions']),
  s('gemstone-guidance', 'Gemstone Guidance', 'Astrology & remedies', 'astrology', 'Discuss gemstones traditionally associated with Vedic astrology.', 'An optional cultural and spiritual practice. There is no guaranteed result from wearing a gemstone.', ['Birth chart discussion', 'Traditional gemstone associations', 'Questions']),
  s('horoscope-reading', 'Horoscope Reading', 'Astrology & remedies', 'astrology', 'Personalized discussion of traditional horoscope interpretations.', 'Explore traditional horoscope themes and reflect on your questions in a personal consultation.', ['Birth details', 'Traditional reading', 'Questions and reflection'])
];
export const featured = ['vivah-sanskar', 'griha-pravesh', 'rudrabhishek', 'satyanarayan', 'havan-yagya', 'navagraha-shanti'].map(slug => services.find(s => s.slug === slug)!);
export const faqs = [
  ['How do I book a puja?', 'Choose a service and send an enquiry with your preferred date, location and requirements. Pandit Ji can confirm availability and arrangements directly.'],
  ['Can Pandit Ji perform a puja at my home?', 'Home and venue-based ceremonies can be discussed. Please share your location so travel and availability can be confirmed.'],
  ['Is puja samagri included?', 'Materials depend on the specific ceremony. Ask for the item list and confirm whether arrangements are included in your quotation.'],
  ['How much does a puja cost?', 'Fees depend on the ceremony, location, duration and required materials. Request a personalized quotation before booking.'],
  ['What information is needed for astrology?', 'Depending on the consultation, you may be asked for your date, time and place of birth. Only share details you are comfortable providing.'],
  ['Can I select a muhurat for my ceremony?', 'Yes, you can enquire about traditional auspicious dates and discuss a suitable time with Pandit Ji.'],
  ['Which languages are available?', 'Please confirm your preferred language when enquiring. Hindi and English were listed in the service information.'],
  ['How do I confirm my booking?', 'A website enquiry is not a confirmed appointment. Confirm the date, fees, location and materials directly with Pandit Ji.']
] as const;
export const gallery = [
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-zu2nxwppbq', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-zoiohpsnzj', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-znj0yzdcsd', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-zlnn2n88ys', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-xt8mlehxv4', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-w7ld6ro2wm', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-tcoqalwi2u', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-qbisagjs6l', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-ox1zb3yq0e', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-o2ngbds1wk', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-kw0gqjyjga', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-pandits-31h5hdc6d1', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-astrologers-cc7gxnap2s', category: 'Puja' },
  { image: 'pandit-akhilesh-radhe-krishna-shastri-salt-lake-city-sector-1-kolkata-astrologers-obv88m27tr', category: 'Puja' },
  { image: 'wedding', category: 'Weddings' },
  { image: 'astrology', category: 'Astrology' },
];
