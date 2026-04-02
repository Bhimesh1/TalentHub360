"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function IntegratedForm() {
    return (
        <section className="py-24 bg-white">
            <div className="container px-4 mx-auto max-w-lg">
                <Card className="shadow-lg border-none bg-gray-50">
                    <CardHeader>
                        <CardTitle className="text-2xl text-center">Get started for free</CardTitle>
                        <CardDescription className="text-center">
                            No credit card required. Cancel anytime.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="first-name">First name</Label>
                                    <Input id="first-name" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="last-name">Last name</Label>
                                    <Input id="last-name" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Work email</Label>
                                <Input id="email" type="email" placeholder="john@company.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company">Company name</Label>
                                <Input id="company" placeholder="Acme Inc." />
                            </div>
                            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                                Create free account
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}
