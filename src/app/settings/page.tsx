"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { Save, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
    const [activeSection, setActiveSection] = useState("Company Profile")
    const sections = ["Company Profile", "Tax & PF Settings", "Leave Policies", "Role & Permissions"]

    return (
        <DashboardLayout title="Settings" breadcrumb="Dashboard / Settings">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Settings Sidebar */}
                <Card className="w-full md:w-64 h-fit border-none shadow-sm">
                    <CardContent className="p-2">
                        <nav className="flex flex-col space-y-1">
                            {sections.map((section) => (
                                <Button
                                    key={section}
                                    variant={activeSection === section ? "secondary" : "ghost"}
                                    onClick={() => setActiveSection(section)}
                                    className={`justify-start ${activeSection === section ? "bg-primary/10 text-primary hover:bg-primary/20" : ""}`}
                                >
                                    {section}
                                </Button>
                            ))}
                        </nav>
                    </CardContent>
                </Card>

                {/* Content Area */}
                <Card className="flex-1 border-none shadow-sm">
                    <CardHeader>
                        <CardTitle>{activeSection}</CardTitle>
                        <CardDescription>
                            Manage your {activeSection.toLowerCase()} details here.
                        </CardDescription>
                    </CardHeader>
                    <Separator />
                    <CardContent className="p-6">
                        <div className="space-y-6">
                            {activeSection === "Company Profile" && (
                                <>
                                    <div className="space-y-2">
                                        <Label>Company Logo</Label>
                                        <div className="flex items-center gap-4">
                                            <div className="h-16 w-16 flex items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-xl border">
                                                P
                                            </div>
                                            <Button variant="outline">
                                                <Upload className="mr-2 h-4 w-4" />
                                                Upload New
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="companyName">Company Name</Label>
                                            <Input id="companyName" defaultValue="PayrollPro Inc." />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="website">Website</Label>
                                            <Input id="website" defaultValue="www.payrollpro.com" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input id="email" type="email" defaultValue="admin@payrollpro.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input id="phone" defaultValue="+91 98765 43210" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Textarea id="address" rows={3} defaultValue="123, Tech Park, Bangalore, India" />
                                    </div>
                                </>
                            )}

                            {activeSection === "Tax & PF Settings" && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Default PF Contribution (%)</Label>
                                            <Input type="number" defaultValue="12" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Professional Tax (Monthly)</Label>
                                            <Input type="number" defaultValue="200" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>TDS Deduction Threshold (Annual)</Label>
                                            <Input type="number" defaultValue="500000" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>HRA Exemption Limit (%)</Label>
                                            <Input type="number" defaultValue="40" />
                                        </div>
                                    </div>
                                </>
                            )}

                            {(activeSection === "Leave Policies" || activeSection === "Role & Permissions") && (
                                <div className="py-12 text-center text-gray-500">
                                    <p>Configuration options for {activeSection} will appear here.</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2 p-6 pt-0">
                        <Button variant="outline">Cancel</Button>
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </DashboardLayout>
    )
}
