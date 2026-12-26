import en from './en.json'
import hi from './hi.json'
import servicesHi from './services.hi.json'
import { business, faqs, services } from '../data'

export type Language = 'en' | 'hi'
export type LocaleProps = { lang: Language }

const dictionaries: Record<Language, typeof en> = { en, hi }
const hindiFaq = [
  [
    'पूजा कैसे बुक करें?',
    'सेवा चुनकर अपनी पसंद की तिथि, स्थान और ज़रूरतें भेजें। पंडित जी से सीधे उपलब्धता और व्यवस्था की पुष्टि करें।',
  ],
  [
    'क्या पंडित जी मेरे घर पर पूजा करा सकते हैं?',
    'घर या आयोजन स्थल पर पूजा के लिए अपना पता बताएँ ताकि यात्रा और उपलब्धता की पुष्टि हो सके।',
  ],
  [
    'क्या पूजा सामग्री शामिल है?',
    'सामग्री पूजा के अनुसार अलग होती है। सूची माँगें और पूछें कि बताए गए शुल्क में सामग्री की व्यवस्था शामिल है या नहीं।',
  ],
  [
    'पूजा का शुल्क कितना है?',
    'शुल्क पूजा, स्थान, अवधि और आवश्यक सामग्री पर निर्भर करता है। बुकिंग से पहले अपने आयोजन का अनुमानित शुल्क पूछें।',
  ],
  [
    'ज्योतिष परामर्श के लिए क्या जानकारी चाहिए?',
    'परामर्श के अनुसार आपकी जन्म तिथि, समय और स्थान पूछा जा सकता है। केवल वही जानकारी दें जिसे साझा करने में आप सहज हों।',
  ],
  [
    'क्या मैं अनुष्ठान के लिए मुहूर्त चुन सकता हूँ?',
    'जी हाँ। शुभ तिथियों के बारे में पूछें और पंडित जी से उपयुक्त समय पर चर्चा करें।',
  ],
  [
    'पूजा किन भाषाओं में उपलब्ध है?',
    'सेवा विवरण में हिंदी और अंग्रेज़ी का उल्लेख है। पूछताछ करते समय अपनी पसंद की भाषा की पुष्टि करें।',
  ],
  [
    'बुकिंग की पुष्टि कैसे होगी?',
    'वेबसाइट पर पूछताछ से बुकिंग पक्की नहीं होती। तिथि, शुल्क, स्थान और सामग्री की पुष्टि सीधे पंडित जी से करें।',
  ],
]

const hindiServices = services.map((service) => ({
  ...service,
  ...servicesHi[service.slug as keyof typeof servicesHi],
}))
const hindiBusiness = {
  ...business,
  name: hi['Pandit Radhe Krishna Shastri'],
  address:
    'ब्लॉक एबी/155, घुनी एक्शन एरिया 1ए, बीवाई बिज़नेस क्लब के पास, महिषबथान रोड, न्यू टाउन एक्शन एरिया 1, कोलकाता 700156, पश्चिम बंगाल',
  area: 'घुनी, न्यू टाउन एक्शन एरिया 1, कोलकाता',
}
export function locale(lang: Language) {
  const messages: Record<string, string> = dictionaries[lang]
  const hindi = lang === 'hi'
  return {
    t: (key: string) => messages[key] ?? key,
    url: (path: string) => (hindi ? '/hi' + path : path),
    services: hindi ? hindiServices : services,
    business: hindi ? hindiBusiness : business,
    faqs: hindi ? hindiFaq : faqs,
  }
}
