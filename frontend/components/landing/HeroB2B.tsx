"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HeroB2B() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">
            <div className="container px-4 mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-blue-600 text-white hover:bg-blue-700 mb-6">
                        TalentHub360
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl mb-6">
                        Solve Your Staffing Shortage with Qualified Indian Talent
                    </h1>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        We connect German employers, hospitals, and universities with pre-verified, German-speaking professionals from India.
                        **Compliant. Efficient. Transparent.**
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="#contact" passHref>
                            <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-6 text-lg">
                                Find Talent Now
                            </Button>
                        </Link>
                        <Link href="#process" passHref>
                            <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-slate-300 text-slate-700 hover:bg-white">
                                Learn How it Works
                            </Button>
                        </Link>
                    </div>

                    <p className="mt-6 text-sm text-slate-500">
                        Trusted by 50+ German Institutions • GDPR Compliant • End-to-End Support
                    </p>
                </div>

                <div className="relative">
                    {/* Abstract visual representation of connection between India and Germany */}
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-50 border border-blue-200 p-8 flex items-center justify-center relative overflow-hidden shadow-xl">
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        <div className="text-center z-10">
                            <div className="text-6xl font-bold text-blue-900 mb-2">5,000+</div>
                            <div className="text-xl text-blue-700 font-medium">Placements Facilitated</div>
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="bg-white p-4 rounded-lg shadow-sm">
                                    <div className="font-bold text-slate-900">Healthcare</div>
                                    <div className="text-xs text-slate-500">Nurses & Doctors</div>
                                </div>
                                <div className="bg-white p-4 rounded-lg shadow-sm">
                                    <div className="font-bold text-slate-900">Ausbildung</div>
                                    <div className="text-xs text-slate-500">Trainees</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
