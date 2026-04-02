"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { MapPin, Briefcase, Clock, CheckCircle2 } from "lucide-react"

interface CandidateProps {
    id: number
    jobTitle: string
    experience: string
    location: string
    availability: string
    price: number
    skills: string[]
}

export default function CandidateCard({ candidate }: { candidate: CandidateProps }) {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg text-gray-900">{candidate.jobTitle}</h3>
                        <div className="flex items-center text-sm text-gray-500 gap-4 mt-1">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {candidate.location}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {candidate.availability}</span>
                        </div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">Verified</Badge>
                </div>
            </CardHeader>
            <CardContent className="pb-3">
                <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-3 rounded border border-gray-100">
                    {candidate.experience}
                </p>
                <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, i) => (
                        <Badge key={i} variant="outline" className="font-normal">{skill}</Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="pt-3 border-t bg-gray-50/50 flex justify-between items-center">
                <div className="text-sm font-medium text-gray-900">
                    €{candidate.price} <span className="text-gray-500 font-normal">to unlock</span>
                </div>
                <Button
                    size="sm"
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => console.log("Unlock requested for", candidate.id)}
                >
                    Unlock Profile
                </Button>
            </CardFooter>
        </Card>
    )
}
