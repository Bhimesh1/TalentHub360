"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function NavbarSaaS() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? "bg-white/80 backdrop-blur-md border-slate-200 py-3" : "bg-transparent border-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#0271E4] text-white font-bold text-xl shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-105">
                        TH
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">TalentHub<span className="text-[#0271E4]">360</span></span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-200/50 shadow-sm">
                    <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-[#0271E4] transition-colors">Features</Link>
                    <Link href="#process" className="text-sm font-medium text-slate-600 hover:text-[#0271E4] transition-colors">How it Works</Link>
                    <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-[#0271E4] transition-colors">Pricing</Link>
                    <Link href="#faq" className="text-sm font-medium text-slate-600 hover:text-[#0271E4] transition-colors">FAQ</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        className="hidden sm:inline-flex text-slate-600 hover:text-[#0271E4] hover:bg-blue-50"
                        asChild
                    >
                        <a href="https://talenthub360.onrender.com" target="_blank" rel="noopener noreferrer">
                            Dashboard
                        </a>
                    </Button>
                    <Button
                        className="rounded-full bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20 px-6"
                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        Get Started
                    </Button>
                </div>
            </div>
        </header>
    )
}
