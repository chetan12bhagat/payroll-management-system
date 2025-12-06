"use client"

import { useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { attendanceRecords } from "@/lib/mockData"
import {
    Calendar as CalendarIcon,
    List,
    Download,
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

export default function AttendancePage() {
    const [viewMode, setViewMode] = useState<"table" | "calendar">("table")
    const [activeTab, setActiveTab] = useState("All")
    const tabs = ["All", "Present", "Absent", "Late", "On Leave"]

    return (
        <DashboardLayout title="Attendance" breadcrumb="Dashboard / Attendance">
            <div className="flex flex-col gap-6">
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

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-2">
                        <Select defaultValue="date">
                            <SelectTrigger className="w-[150px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="date">Date</SelectItem>
                                <SelectItem value="name">Name</SelectItem>
                            </SelectContent>
                        </Select>
                        <Input type="date" className="w-[150px]" />
                        <Select defaultValue="all">
                            <SelectTrigger className="w-[150px]">
                                <SelectValue placeholder="Department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="engineering">Engineering</SelectItem>
                                <SelectItem value="design">Design</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center bg-gray-100 p-1 rounded-lg">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode("table")}
                                className={viewMode === "table" ? "bg-white shadow-sm" : "hover:bg-gray-200"}
                            >
                                <List className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode("calendar")}
                                className={viewMode === "calendar" ? "bg-white shadow-sm" : "hover:bg-gray-200"}
                            >
                                <CalendarIcon className="h-4 w-4" />
                            </Button>
                        </div>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </div>

                {viewMode === "table" ? (
                    <Card className="border-none shadow-sm">
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[50px]">
                                            <input type="checkbox" className="rounded border-gray-300" />
                                        </TableHead>
                                        <TableHead>Employee</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Check-in</TableHead>
                                        <TableHead>Check-out</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Working Hours</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {attendanceRecords.map((record) => (
                                        <TableRow key={record.id}>
                                            <TableCell>
                                                <input type="checkbox" className="rounded border-gray-300" />
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarFallback>{record.avatar}</AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-medium text-gray-900">
                                                        {record.employee}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{record.date}</TableCell>
                                            <TableCell>{record.checkIn}</TableCell>
                                            <TableCell>{record.checkOut}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        record.status === "Present"
                                                            ? "default"
                                                            : record.status === "Absent"
                                                                ? "destructive"
                                                                : "secondary"
                                                    }
                                                    className={
                                                        record.status === "Present"
                                                            ? "bg-green-100 text-green-700 hover:bg-green-100"
                                                            : record.status === "Absent"
                                                                ? "bg-red-100 text-red-700 hover:bg-red-100"
                                                                : record.status === "Late"
                                                                    ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                                                                    : "bg-blue-100 text-blue-700 hover:bg-blue-100"
                                                    }
                                                >
                                                    {record.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{record.hours}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="h-[400px] flex items-center justify-center border-dashed">
                        <div className="text-center text-gray-500">
                            <CalendarIcon className="mx-auto h-12 w-12 opacity-50 mb-4" />
                            <h3 className="text-lg font-medium">Calendar View</h3>
                            <p>Monthly attendance calendar visualization would go here.</p>
                        </div>
                    </Card>
                )}
                {viewMode === 'table' && (
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Showing 1-7 of 124 records
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" disabled>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                                1
                            </Button>
                            <Button variant="ghost" size="sm">2</Button>
                            <Button variant="outline" size="icon">
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}
