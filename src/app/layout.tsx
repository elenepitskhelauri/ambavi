import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const outfit=Outfit({subsets:["latin"],variable:"--font-outfit"});
const jakarta=Plus_Jakarta_Sans({subsets:["latin"],variable:"--font-jakarta"});
export const metadata: Metadata={title:"AMBAVI — Learn Georgian",description:"Georgian language that opens new opportunities."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}><body>{children}</body></html>;}
