import { Stethoscope, GraduationCap, Briefcase, Building2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const categories = [
    {
        title: "Healthcare Professionals",
        description: "Qualified Nurses and Doctors ready for the German healthcare system.",
        icon: Stethoscope,
        details: ["B1/B2 German Level", "Degree Recognized", "Visa Support"],
        color: "text-blue-600"
    },
    {
        title: "Ausbildung (Vocational)",
        description: "Motivated trainees for Nursing, Hospitality, IT, and Trades.",
        icon: GraduationCap,
        details: ["A2/B1 German Level", "Aptitude Verified", "3-Year Commitment"],
        color: "text-green-600"
    },
    {
        title: "University Students",
        description: "Talented students for Bachelors and Masters programs.",
        icon: Building2,
        details: ["Academic Excellence", "Blocked Account Ready", "Uni-Assist Support"],
        color: "text-purple-600"
    },
    {
        title: "Skilled Workers",
        description: "Experienced professionals in IT, Engineering, and Mechanics.",
        icon: Briefcase,
        details: ["Specialized Skills", "English/German fluent", "Blue Card Eligible"],
        color: "text-orange-600"
    }
]

export default function PlacementCategories() {
    return (
        <section id="categories" className="py-24 bg-white">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
                        Specialized Talent Pools for Your Needs
                    </h2>
                    <p className="text-lg text-slate-600">
                        We don't just send CVs. We build specialized pipelines for specific German industries, ensuring candidates are language-ready and culturally prepared.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, index) => (
                        <Card key={index} className="border-slate-200 hover:border-blue-300 hover:shadow-md transition-all">
                            <CardHeader>
                                <cat.icon className={`w-12 h-12 ${cat.color} mb-4`} />
                                <CardTitle className="text-xl">{cat.title}</CardTitle>
                                <CardDescription>{cat.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {cat.details.map((detail, i) => (
                                        <li key={i} className="flex items-center text-sm text-slate-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2" />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
