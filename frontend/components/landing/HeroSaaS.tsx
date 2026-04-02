"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, PlayCircle, BarChart3, Users, LayoutDashboard, Settings, Bell, Search, Filter } from "lucide-react"

export default function HeroSaaS() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-white">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#dbeafe,transparent)]"></div>
            </div>

            <div className="container px-4 mx-auto text-center max-w-6xl relative z-10">

                {/* Pill Label */}
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-[#0271E4] mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <span className="flex h-2 w-2 rounded-full bg-[#0271E4]"></span>
                    New Generation Recruitment OS
                </div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                    The All-In-One <span className="text-[#0271E4]">Recruitment OS</span> <br className="hidden md:block" />
                    for German Employers.
                </h1>

                {/* Subheadline */}
                <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    Manage sourcing, interviews, and visa processing in one unified dashboard.
                    Use our verified talent pools as powerful <strong>add-ons</strong> to your workflow.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                    <Button
                        size="lg"
                        className="rounded-full bg-[#0271E4] hover:bg-blue-700 text-white px-8 h-14 text-lg shadow-xl shadow-blue-500/20 transition-all hover:scale-105"
                        asChild
                    >
                        <a href="https://talenthub360.onrender.com/marketplace" target="_blank" rel="noopener noreferrer">
                            Start Hiring Now
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </a>
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-50 px-8 h-14 text-lg"
                        onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        <PlayCircle className="mr-2 w-5 h-5 text-slate-400" />
                        See How it Works
                    </Button>
                </div>

                {/* HIGH-FIDELITY DASHBOARD MOCKUP */}
                <div className="relative mx-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-1000 delay-500">
                    {/* Window Controls */}
                    <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                    <div className="flex h-[500px] text-left">
                        {/* SIDEBAR */}
                        <div className="w-64 bg-slate-50/50 border-r border-slate-100 p-4 hidden md:flex flex-col gap-6">
                            <div className="flex items-center gap-2 px-2">
                                <div className="w-8 h-8 rounded-lg bg-[#0271E4] flex items-center justify-center text-white font-bold">T</div>
                                <span className="font-bold text-slate-700">TalentHub</span>
                            </div>
                            <nav className="space-y-1">
                                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-50 text-[#0271E4] font-medium text-sm">
                                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-100 font-medium text-sm transition-colors">
                                    <Users className="w-4 h-4" /> Candidates
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-100 font-medium text-sm transition-colors">
                                    <BarChart3 className="w-4 h-4" /> Analytics
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-100 font-medium text-sm transition-colors">
                                    <Settings className="w-4 h-4" /> Settings
                                </div>
                            </nav>

                            <div className="mt-auto bg-violet-50 p-4 rounded-xl border border-violet-100">
                                <div className="text-xs font-semibold text-violet-700 mb-1">Visa Processing</div>
                                <div className="w-full bg-violet-200 h-1.5 rounded-full mb-2">
                                    <div className="w-3/4 bg-violet-600 h-1.5 rounded-full"></div>
                                </div>
                                <div className="text-[10px] text-violet-500">12 Candidates waiting</div>
                            </div>
                        </div>

                        {/* MAIN DASHBOARD CONTENT */}
                        <div className="flex-1 bg-white p-6 md:p-8 overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">Recruitment Overview</h2>
                                    <p className="text-sm text-slate-500">Good morning, Sarah!</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input className="pl-9 pr-4 py-2 border border-slate-200 rounded-full text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-100" placeholder="Search..." />
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#0271E4] hover:bg-blue-50 transition-colors">
                                        <Bell className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-6 mb-8">
                                <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-sm text-slate-500 mb-1">Total Hires</div>
                                    <div className="text-3xl font-bold text-slate-900">42 <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-0.5 rounded-full ml-2">+12%</span></div>
                                </div>
                                <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-sm text-slate-500 mb-1">Time to Fill</div>
                                    <div className="text-3xl font-bold text-slate-900">18d <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-0.5 rounded-full ml-2">-2 days</span></div>
                                </div>
                                <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-sm text-slate-500 mb-1">Active Pipeline</div>
                                    <div className="text-3xl font-bold text-slate-900">156</div>
                                </div>
                            </div>

                            {/* Chart & Activity */}
                            <div className="grid grid-cols-3 gap-6 h-full">
                                {/* Chart Widget */}
                                <div className="col-span-2 p-6 rounded-2xl border border-slate-100 bg-slate-50/30">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="font-bold text-slate-800">Hiring Velocity</h3>
                                        <button className="text-xs text-slate-500 flex items-center gap-1 hover:text-[#0271E4]"><Filter className="w-3 h-3" /> Filter</button>
                                    </div>
                                    {/* CSS Simulated Chart */}
                                    <div className="flex items-end justify-between h-32 gap-4 px-2">
                                        {/* Bars */}
                                        <div className="w-12 bg-blue-100 rounded-t-lg h-[60%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100">12</div></div>
                                        <div className="w-12 bg-blue-200 rounded-t-lg h-[40%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100">8</div></div>
                                        <div className="w-12 bg-[#0271E4] rounded-t-lg h-[80%] relative group shadow-lg shadow-blue-500/20"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-[#0271E4] opacity-100">24</div></div>
                                        <div className="w-12 bg-blue-200 rounded-t-lg h-[50%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100">10</div></div>
                                        <div className="w-12 bg-blue-100 rounded-t-lg h-[70%] relative group"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 opacity-0 group-hover:opacity-100">18</div></div>
                                    </div>
                                    <div className="flex justify-between mt-2 text-xs text-slate-400 px-2">
                                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
                                    </div>
                                </div>

                                {/* Sentiment / Pipeline Widget */}
                                <div className="col-span-1 p-6 rounded-2xl border border-slate-100 bg-white">
                                    <h3 className="font-bold text-slate-800 mb-4">Sentiment Score</h3>
                                    <div className="relative aspect-[2/1] overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-green-100 opacity-20"></div>
                                        {/* Gauge visualization (CSS arch) */}
                                        <div className="w-full h-full rounded-t-full border-[20px] border-slate-100 border-b-0 relative">
                                            <div className="absolute top-0 left-0 w-full h-full rounded-t-full border-[20px] border-[#0271E4] border-b-0 border-l-transparent border-r-transparent rotate-45 origin-bottom"></div>
                                        </div>
                                        <div className="absolute bottom-0 text-center w-full">
                                            <div className="text-3xl font-bold text-slate-900">92%</div>
                                            <div className="text-[10px] text-green-600 font-bold uppercase tracking-wide">Positive</div>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-3">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-slate-500">Candidate Experience</span>
                                            <span className="font-bold text-slate-900">4.8/5</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 rounded-full">
                                            <div className="bg-green-500 h-1.5 rounded-full w-[96%]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
