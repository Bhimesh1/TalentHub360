"use client"

import { Button } from "@/components/ui/button"

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-white">
            <div className="container px-4 mx-auto text-center">
                <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl mb-6">
                    Recruiting software that helps<br />you hire faster. For free.
                </h1>
                <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10">
                    Attract, screen, and manage the best candidates to grow your team — one great hire at a time.
                </p>
                <div className="flex justify-center gap-4">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full">
                        Get started for free
                    </Button>
                </div>

                <div className="mt-16 grayscale opacity-60">
                    <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">
                        Trusted by over 100,000 companies worldwide
                    </p>
                    <div className="flex flex-wrap justify-center gap-8 items-center">
                        {/* Placeholders for logos */}
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                        <div className="h-8 w-24 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
