"use client"

import NavbarSaaS from "@/components/layout/NavbarSaaS"
import HeroSaaS from "@/components/landing/HeroSaaS"
import LogoTicker from "@/components/landing/LogoTicker"
import FeatureGrid from "@/components/landing/FeatureGrid"
import ProcessSaaS from "@/components/landing/ProcessSaaS"
import FAQ from "@/components/landing/FAQ"
import IntegratedFormB2B from "@/components/landing/IntegratedFormB2B"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans bg-white selection:bg-blue-100">
      <NavbarSaaS />

      <main>
        <HeroSaaS />
        <LogoTicker />
        <FeatureGrid />
        <ProcessSaaS />

        {/* Compliance Section simplified into features or could be added back if needed, keeping flow clean for now, jumping to form */}
        <section className="py-24 bg-slate-900 text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">100% Compliant & Secure</h2>
            <p className="text-slate-400 max-w-2xl mx-auto mb-8">
              We adhere strictly to German labor laws, GDPR, and the WHO Code of Conduct for international recruitment.
            </p>
            <div className="flex justify-center gap-8 opacity-50">
              <span>GDPR Ready</span>
              <span>Fair Recruitment</span>
              <span>Visa Support</span>
            </div>
          </div>
        </section>

        <FAQ />
        <IntegratedFormB2B />
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 text-slate-600">
        <div className="container px-4 mx-auto grid md:grid-cols-4 gap-8 mb-8 text-sm">
          <div className="col-span-2 pr-8">
            <span className="text-xl font-bold text-slate-900 mb-4 block">TalentHub360</span>
            <p>Connecting the best of Indian talent with German opportunity. Secure, verifiable, and compliant.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-2">
              <li><Link href="#features" className="hover:text-blue-600">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-blue-600">Pricing</Link></li>
              <li><Link href="#" className="hover:text-blue-600">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><button onClick={() => alert("Coming soon...")} className="hover:text-blue-600">Imprint</button></li>
              <li><button onClick={() => alert("Coming soon...")} className="hover:text-blue-600">Privacy</button></li>
              <li><Link href="#contact" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="container px-4 mx-auto pt-8 border-t border-slate-100 text-xs text-center text-slate-400">
          © {new Date().getFullYear()} TalentHub360 via Sigilnet. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
