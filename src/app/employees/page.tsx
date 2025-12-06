"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { employeesData } from "@/lib/mockData"
import {
    Search,
    Download,
    Plus,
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

export default function EmployeesPage() {
    const [activeTab, setActiveTab] = useState("All Employees")
    const tabs = ["All Employees", "Active", "Inactive", "New Joinees", "Probation"]

    return (
        <DashboardLayout title="Employees" breadcrumb="Dashboard / Employees">
            <div className="flex flex-col gap-6">
                {/* Header Actions */}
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
                        <Select defaultValue="name">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="name">Name</SelectItem>
                                <SelectItem value="date">Date of Joining</SelectItem>
                                <SelectItem value="dept">Department</SelectItem>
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
                                <SelectItem value="marketing">Marketing</SelectItem>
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
                            <Plus className="mr-2 h-4 w-4" />
                            Add Employee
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
                                    <TableHead>Department</TableHead>
                                    <TableHead>Date of Joining</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Net Salary</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employeesData.map((emp) => (
                                    <TableRow key={emp.id}>
                                        <TableCell>
                                            <input type="checkbox" className="rounded border-gray-300" />
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarFallback>{emp.avatar}</AvatarFallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-gray-900">
                                                        {emp.name}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        {emp.designation}
                                                    </span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{emp.dept}</TableCell>
                                        <TableCell>{emp.date}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    emp.status === "Active"
                                                        ? "default"
                                                        : emp.status === "Inactive"
                                                            ? "secondary"
                                                            : "outline"
                                                }
                                                className={
                                                    emp.status === "Active"
                                                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                                                        : emp.status === "Inactive"
                                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-100"
                                                            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                                                }
                                            >
                                                {emp.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-gray-500 font-medium">
                                            {emp.salary}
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
                        Showing 1-7 of 124 employees
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" disabled>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                            1
                        </Button>
                        <Button variant="ghost" size="sm">2</Button>
                        <Button variant="ghost" size="sm">3</Button>
                        <span className="text-gray-500">...</span>
                        <Button variant="ghost" size="sm">12</Button>
                        <Button variant="outline" size="icon">
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
