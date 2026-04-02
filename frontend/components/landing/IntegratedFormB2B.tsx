"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function IntegratedFormB2B() {
    return (
        <section className="py-24 bg-white" id="contact">
            <div className="container px-4 mx-auto max-w-4xl">
                <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

                    <div className="p-12 md:w-1/2 flex flex-col justify-center bg-blue-700 text-white">
                        <h3 className="text-3xl font-bold mb-6">Partner With Us</h3>
                        <p className="text-blue-100 mb-8 text-lg">
                            Ready to solve your staffing challenges? Fill out the form and our account manager will contact you within 24 hours.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">1</div>
                                <span>Schedule a Consultation</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">2</div>
                                <span>Define Your Requirements</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">3</div>
                                <span>Receive Shortlisted Profiles</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-12 md:w-1/2 bg-white">
                        <form
                            className="space-y-4"
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Thank you for your interest! A TalentHub360 representative will contact you shortly.");
                            }}
                        >
                            <div className="space-y-2">
                                <Label htmlFor="company-name">Company / Institution Name</Label>
                                <Input id="company-name" placeholder="e.g. St. Mary Hospital" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="contact-name">Contact Person</Label>
                                    <Input id="contact-name" placeholder="Full Name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Work Email</Label>
                                    <Input id="email" type="email" placeholder="hr@hospital.de" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" placeholder="+49 ..." required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="requirements">Hiring Requirements</Label>
                                <Textarea
                                    id="requirements"
                                    placeholder="e.g. We need 5 ICU Nurses and 2 Doctors..."
                                />
                            </div>

                            <Button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white h-12 text-lg">
                                Request Partnership Info
                            </Button>
                            <p className="text-xs text-center text-gray-500 mt-4">
                                By submitting, you agree to our Privacy Policy. Your data is secure.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}
