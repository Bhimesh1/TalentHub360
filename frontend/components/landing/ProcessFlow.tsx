import { FileCheck, Search, Key, Plane } from "lucide-react"

const steps = [
    {
        title: "Sign Framework Agreement",
        description: "Establish a trusted partnership with a standard MOU detailing terms and compliance.",
        icon: FileCheck
    },
    {
        title: "Browse & Select",
        description: "Access our anonymized database of pre-screened candidates filtered by your criteria.",
        icon: Search
    },
    {
        title: "Unlock & Interview",
        description: "Request full profiles and schedule interviews with your shortlisted candidates.",
        icon: Key
    },
    {
        title: "Visa & Deployment",
        description: "We handle the visa processing, recognition, and travel arrangements.",
        icon: Plane
    }
]

export default function ProcessFlow() {
    return (
        <section id="process" className="py-24 bg-slate-50">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
                        A Transparent, Compliant Hiring Process
                    </h2>
                    <p className="text-lg text-slate-600">
                        From agreement to arrival, we manage the complexity of cross-border recruitment so you can focus on welcoming your new team members.
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-10" />

                    <div className="grid md:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative">
                                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold mb-6 mx-auto md:mx-0 shadow-lg shadow-blue-200">
                                    {index + 1}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
