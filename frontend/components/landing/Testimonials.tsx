export default function Testimonials() {
    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="container px-4 mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-16">Trusted by the world's best companies</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                        <div className="mb-6 flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-yellow-400">★</span>)}
                        </div>
                        <p className="text-gray-600 mb-6 font-medium">"The platform completely transformed our hiring process. We found qualified nurses in days, not months."</p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                            <div>
                                <p className="font-bold text-sm">Sarah Miller</p>
                                <p className="text-xs text-gray-500">HR Director, CareHome GmbH</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                        <div className="mb-6 flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-yellow-400">★</span>)}
                        </div>
                        <p className="text-gray-600 mb-6 font-medium">"Simple clear pricing and immediate access to candidates. No hidden fees, just great talent."</p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                            <div>
                                <p className="font-bold text-sm">Thomas Weber</p>
                                <p className="text-xs text-gray-500">Recruiter, AutoTech</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm text-left">
                        <div className="mb-6 flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-yellow-400">★</span>)}
                        </div>
                        <p className="text-gray-600 mb-6 font-medium">"The masking feature ensures we focus on skills first. It's the most fair recruitment tool we've used."</p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                            <div>
                                <p className="font-bold text-sm">Julia Schmidt</p>
                                <p className="text-xs text-gray-500">Talent Lead, StartUp Inc</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
