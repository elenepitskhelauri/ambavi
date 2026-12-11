import type { Metadata } from "next";
import SiteHeader from "@/components/ambavi/landing/SiteHeader";
import Hero from "@/components/ambavi/landing/Hero";
import Features from "@/components/ambavi/landing/Features";
import PricingPreview from "@/components/ambavi/landing/PricingPreview";
import Testimonials from "@/components/ambavi/landing/Testimonials";
import Faq from "@/components/ambavi/landing/Faq";
import SiteFooter from "@/components/ambavi/landing/SiteFooter";
export const metadata: Metadata={title:"AMBAVI — Georgian language that opens new opportunities",description:"Learn Georgian through interactive lessons, handwriting challenges, real-life conversations and career-specific courses. Two free lessons, no card needed."};
export default function Home(){return <div className="min-h-screen bg-background"><SiteHeader/><main><Hero/><Features/><PricingPreview/><Testimonials/><Faq/></main><SiteFooter/></div>;}
