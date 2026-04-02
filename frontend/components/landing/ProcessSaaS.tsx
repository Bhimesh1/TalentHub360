import { FileText, Search, KeyRound, Plane } from "lucide-react"

export default function ProcessSaaS() {
    const steps = [
        {
            title: "Framework Agreement",
            desc: "Sign a standard MOU defining compliance & terms.",
            icon: FileText,
            color: "bg-orange-100 text-orange-600"
        },
        {
            title: "Smart Selection",
            desc: "Browse pre-verified profiles filtered by AI.",
            icon: Search,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Unlock & Interview",
            desc: "Reveal full details and interview candidates.",
            icon: KeyRound,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Visa & Onboarding",
            desc: "We handle the paperwork and relocation.",
            icon: Plane,
            color: "bg-green-100 text-green-600"
        }
    ]

    return (
        <section id="process" className="py-24 bg-white">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
                    <p className="text-slate-500 mt-2">Simple 4-step process to your new hire</p>
                </div>

                <div className="grid md:grid-cols-4 gap-8 relative">
                    <div className="hidden md:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-slate-100 -z-10"></div>

                    {steps.map((step, i) => (
                        <div key={i} className="flex flex-col items-center text-center group">
                            <div className={`w-20 h-20 rounded-3xl ${step.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                            <p className="text-sm text-slate-500 px-4">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
