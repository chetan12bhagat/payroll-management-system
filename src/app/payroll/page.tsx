"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { payrollRunsData } from "@/lib/mockData"
import {
    Search,
    Download,
    Play,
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
import { Card, CardContent } from "@/components/ui/card"

export default function PayrollPage() {
    const [activeTab, setActiveTab] = useState("All")
    const tabs = ["All", "Draft", "For Review", "Generated", "Locked"]

    return (
        <DashboardLayout title="Payroll" breadcrumb="Dashboard / Payroll">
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
                        <Select defaultValue="updated">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="updated">Last Updated</SelectItem>
                                <SelectItem value="month">Month</SelectItem>
                                <SelectItem value="cost">Total Cost</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select defaultValue="all">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Departments</SelectItem>
                                <SelectItem value="engineering">Engineering</SelectItem>
                                <SelectItem value="design">Design</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                            <Input
                                placeholder="Search by month..."
                                className="pl-8 w-[250px]"
                            />
                        </div>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                        <Button>
                            <Play className="mr-2 h-4 w-4" />
                            Run Payroll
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
                                    <TableHead>Payroll Run Name</TableHead>
                                    <TableHead>Month</TableHead>
                                    <TableHead>Last Activity</TableHead>
                                    <TableHead>Total Employees</TableHead>
                                    <TableHead>Total Cost</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {payrollRunsData.map((run) => (
                                    <TableRow key={run.id}>
                                        <TableCell>
                                            <input type="checkbox" className="rounded border-gray-300" />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-900">
                                                    {run.name}
                                                </span>
                                                <span className="text-sm text-gray-500">
                                                    Created: {run.created}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>{run.month}</TableCell>
                                        <TableCell>{run.lastActivity}</TableCell>
                                        <TableCell>{run.employees}</TableCell>
                                        <TableCell className="font-medium">{run.cost}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    run.status === "Locked"
                                                        ? "secondary"
                                                        : run.status === "Draft"
                                                            ? "outline"
                                                            : "default"
                                                }
                                                className={
                                                    run.status === "Locked"
                                                        ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                                                        : run.status === "Draft"
                                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-100"
                                                            : "bg-green-100 text-green-700 hover:bg-green-100"
                                                }
                                            >
                                                {run.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2">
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
                        Showing 1-4 of 4 runs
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
