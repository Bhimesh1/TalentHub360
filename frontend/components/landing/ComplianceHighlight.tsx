import { ShieldCheck, CheckCircle } from "lucide-react"

export default function ComplianceHighlight() {
    return (
        <section id="compliance" className="py-24 bg-blue-900 text-white overflow-hidden">
            <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="flex items-center gap-3 mb-6 text-blue-300">
                        <ShieldCheck className="w-8 h-8" />
                        <span className="font-semibold tracking-wider uppercase">German Standard Compliance</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                        Zero Compromise on Quality and Legality
                    </h2>
                    <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                        International recruitment requires strict adherence to legal frameworks. We ensure every candidate and process meets the highest standards of the German Federal Employment Agency and GDPR.
                    </p>

                    <ul className="space-y-4">
                        {[
                            "GDPR Compliant Data Handling",
                            "Verified Language Certificates (Goethe/TELC/ÖSD)",
                            "Recognition (Anerkennung) Support",
                            "Fair Recruitment Practices (WHO Code)"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                                <span className="font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-blue-800/50 p-8 rounded-2xl backdrop-blur-sm border border-blue-700">
                        <div className="text-4xl font-bold text-white mb-2">100%</div>
                        <div className="text-blue-200">Document Verification</div>
                    </div>
                    <div className="bg-blue-800/50 p-8 rounded-2xl backdrop-blur-sm border border-blue-700">
                        <div className="text-4xl font-bold text-white mb-2">98%</div>
                        <div className="text-blue-200">Visa Success Rate</div>
                    </div>
                    <div className="bg-blue-800/50 p-8 rounded-2xl backdrop-blur-sm border border-blue-700">
                        <div className="text-4xl font-bold text-white mb-2">B1-C1</div>
                        <div className="text-blue-200">Language Levels</div>
                    </div>
                    <div className="bg-blue-800/50 p-8 rounded-2xl backdrop-blur-sm border border-blue-700">
                        <div className="text-4xl font-bold text-white mb-2">24/7</div>
                        <div className="text-blue-200">Recruiter Support</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
