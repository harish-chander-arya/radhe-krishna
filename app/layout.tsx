import type {Metadata} from 'next';
import '@fontsource-variable/manrope';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import './globals.css';
import {Header,Footer} from '@/components/chrome';
export const metadata:Metadata={title:{default:'Pandit Radhe Krishna Shastri | Vedic Puja & Astrology in Kolkata',template:'%s | Pandit Radhe Krishna Shastri'},description:'Traditional Hindu puja, wedding ceremonies and Vedic astrology consultation in New Town, Kolkata. Enquire about your ceremony.',icons:{icon:'/images/icon.png'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="font-sans antialiased"><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:p-3">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
