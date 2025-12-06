"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { payslipsData } from "@/lib/mockData"
import {
    Search,
    Download,
    Send,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export default function PayslipsPage() {
    const [activeTab, setActiveTab] = useState("All Payslips")
    const tabs = ["All Payslips", "Generated", "Sent", "Downloaded"]

    return (
        <DashboardLayout title="Payslips" breadcrumb="Dashboard / Payslips">
            <div className="flex flex-col gap-6">
                {/* Tabs */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                        {tabs.map((tab) => (
                            <Button
                                key={tab}
                                variant={activeTab === tab ? "default" : "ghost"}
                                onClick={() => setActiveTab(tab)}
                                className="rounded-full"
                            >
                                {tab}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-2">
                        <Select defaultValue="date">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="date">Date</SelectItem>
                                <SelectItem value="name">Employee Name</SelectItem>
                                <SelectItem value="amount">Amount</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select defaultValue="dec">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Month" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="dec">December 2024</SelectItem>
                                <SelectItem value="nov">November 2024</SelectItem>
                                <SelectItem value="oct">October 2024</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                            <Input
                                placeholder="Search employees..."
                                className="pl-8 w-[250px]"
                            />
                        </div>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                        <Button>
                            <Send className="mr-2 h-4 w-4" />
                            Send All
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <Card className="border-none shadow-sm">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50px]">
                                        <input type="checkbox" className="rounded border-gray-300" />
                                    </TableHead>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Month</TableHead>
                                    <TableHead>Net Salary</TableHead>
                                    <TableHead>Generated On</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {payslipsData.map((slip) => (
                                    <TableRow key={slip.id}>
                                        <TableCell>
                                            <input type="checkbox" className="rounded border-gray-300" />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarFallback>{slip.avatar}</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium text-gray-900">
                                                    {slip.employee}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{slip.month}</TableCell>
                                        <TableCell className="font-medium">{slip.salary}</TableCell>
                                        <TableCell>{slip.generated}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    slip.status === "Sent"
                                                        ? "default"
                                                        : slip.status === "Downloaded"
                                                            ? "secondary"
                                                            : "outline"
                                                }
                                                className={
                                                    slip.status === "Sent"
                                                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                                                        : slip.status === "Downloaded"
                                                            ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                                                            : "bg-gray-100 text-gray-700 hover:bg-gray-100"
                                                }
                                            >
                                                {slip.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="sm">
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="sm">
                                                    View
                                                </Button>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Pagination */}
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                        Showing 1-6 of 6 payslips
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" disabled>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                            1
                        </Button>
                        <Button variant="outline" size="icon" disabled>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
