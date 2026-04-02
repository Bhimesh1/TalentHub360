import { UserPlus, Stethoscope, GraduationCap, Building } from "lucide-react"

export default function FeatureGrid() {
    return (
        <section id="features" className="py-24 bg-white relative overflow-hidden">

            <div className="container px-4 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                        Modular <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-[#0271E4]">Talent Add-ons</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Enhance your dashboard with specialized placement modules. Activate only the pipelines you need.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {/* Card 1: Healthcare Module */}
                    <div className="md:col-span-2 row-span-1 md:row-span-2 bg-[#F0F9FF] rounded-3xl p-8 border border-blue-50 shadow-sm transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Stethoscope className="w-64 h-64 text-[#0271E4] rotate-[-15deg] translate-x-12 translate-y-[-12]" />
                        </div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#0271E4] mb-6 shadow-sm">
                                    <Stethoscope className="w-6 h-6" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-2">Healthcare Module</h3>
                                <p className="text-slate-600 max-w-md">Activate the direct pipeline to verified Nurses and Doctors.</p>
                            </div>

                            <div className="bg-white p-4 rounded-xl border border-blue-100 flex items-center gap-4 max-w-md">
                                <div className="text-xs font-bold uppercase text-slate-400 tracking-wider">Status</div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    <span className="text-sm font-bold text-slate-700">Live Pipeline Active</span>
                                </div>
                                <div className="ml-auto text-sm font-bold text-[#0271E4]">450+ Candidates</div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Ausbildung Module (Green/Mint) */}
                    <div className="bg-[#F0FDF4] rounded-3xl p-8 border border-green-50 shadow-sm transition-all group relative overflow-hidden">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-green-600 mb-6 shadow-sm">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Ausbildung Add-on</h3>
                        <p className="text-sm text-slate-600 mb-4">Connect with motivated trainees for Nursing & IT.</p>
                        <button className="mt-auto py-2 px-4 rounded-full bg-white text-xs font-bold text-green-700 shadow-sm hover:bg-green-50 transition-colors">
                            Activate Module
                        </button>
                    </div>

                    {/* Card 3: University Module (Lavender/Purple) */}
                    <div className="bg-[#FAF5FF] rounded-3xl p-8 border border-purple-50 shadow-sm transition-all group relative overflow-hidden">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-purple-600 mb-6 shadow-sm">
                            <Building className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">University Add-on</h3>
                        <p className="text-sm text-slate-600">Short-term placements for Bachelors & Masters students.</p>
                        <div className="absolute bottom-6 right-6 opacity-20">
                            <Building className="w-24 h-24 text-purple-400" />
                        </div>
                    </div>

                    {/* Card 4: Skilled Workers (Pastel Orange) */}
                    <div className="md:col-span-3 bg-[#FFF7ED] rounded-3xl p-8 border border-orange-50 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                        <div className="relative z-10 max-w-2xl flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-orange-500 shadow-sm flex-shrink-0">
                                <UserPlus className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Skilled Workers (Fachkräfte)</h3>
                                <p className="text-slate-600 mt-1">Experienced IT & Engineering professionals. Blue Card eligible.</p>
                            </div>
                        </div>
                        <div className="relative z-10 flex-shrink-0">
                            <button className="px-6 py-3 bg-white text-orange-600 rounded-full font-bold border border-orange-100 hover:bg-orange-50 transition-colors shadow-sm">
                                Explore Talent Pool
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
