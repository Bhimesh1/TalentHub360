"use client"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQ() {
    const faqs = [
        {
            question: "How does the 'Recruitment OS' differ from a traditional agency?",
            answer: "Traditional agencies are opaque and manual. TalentHub360 provides a transparent digital dashboard where you can track every step of the process, from sourcing to visa approval, in real-time. We combine software efficiency with expert ground support."
        },
        {
            question: "Are the candidates already German qualified?",
            answer: "Yes. Our 'Healthcare Module' only features candidates who have already achieved B1 or B2 German proficiency and have started their recognition process (Anerkennungsverfahren). We pre-verify all documents before they reach your dashboard."
        },
        {
            question: "What is the cost of the platform?",
            answer: "We operate on a SaaS model + Success Fee. You pay a small monthly subscription for the dashboard access, and a success fee is only charged when a candidate actually starts working for you. Contact us for a custom quote."
        },
        {
            question: "How long does the visa process take?",
            answer: "Typically 3-6 months. However, our specialized 'Fast-Track' support (Beschleunigtes Fachkräfteverfahren) and digital document handling significantly reduce administrative delays compared to traditional methods."
        },
        {
            question: "Can I hire for multiple locations?",
            answer: "Absolutely. The dashboard allows you to manage multiple 'Hiring Projects' or locations under one master account, giving you a centralized view of your entire organization's recruitment."
        }
    ]

    return (
        <section id="faq" className="py-24 bg-slate-50">
            <div className="container px-4 mx-auto max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                    <p className="text-slate-600">Everything you need to know about the TalentHub360 platform.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-white px-6 rounded-xl border border-slate-200">
                            <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-[#0271E4] hover:no-underline py-6">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
