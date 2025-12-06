"use client"

import DashboardLayout from "@/components/layout/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CreditCard, Calendar, Activity, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend,
} from "recharts"

const kpiData = [
    {
        title: "Total Employees",
        value: "124",
        change: "+4 this month",
        icon: Users,
        color: "text-primary",
        bgColor: "bg-primary/10",
        changeColor: "text-gray-500",
    },
    {
        title: "Payroll Cost",
        value: "₹ 42,50,000",
        change: "+12% vs last month",
        icon: CreditCard,
        color: "text-green-600",
        bgColor: "bg-green-100",
        changeColor: "text-green-600",
    },
    {
        title: "Pending Leaves",
        value: "8",
        change: "Needs Attention",
        icon: Calendar,
        color: "text-orange-600",
        bgColor: "bg-orange-100",
        changeColor: "text-orange-600",
    },
    {
        title: "Payroll Status",
        value: "Ready",
        sub: "For Jan 2025",
        icon: Activity,
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        changeColor: "text-blue-600",
    },
]

const payrollTrendData = [
    { name: "Aug", cost: 3800000 },
    { name: "Sep", cost: 3950000 },
    { name: "Oct", cost: 3900000 },
    { name: "Nov", cost: 4100000 },
    { name: "Dec", cost: 4250000 },
    { name: "Jan", cost: 4250000 },
]

const attendanceData = [
    { name: "Mon", present: 118, absent: 4, late: 2 },
    { name: "Tue", present: 120, absent: 2, late: 2 },
    { name: "Wed", present: 115, absent: 6, late: 3 },
    { name: "Thu", present: 121, absent: 2, late: 1 },
    { name: "Fri", present: 119, absent: 3, late: 2 },
]

export default function DashboardPage() {
    return (
        <DashboardLayout title="Dashboard" breadcrumb="Dashboard / Overview">
            <div className="flex flex-col gap-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-4 gap-6">
                    {kpiData.map((kpi, index) => (
                        <Card key={index} className="border-none shadow-sm">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between">
                                    <span className="text-sm font-medium text-gray-500">
                                        {kpi.title}
                                    </span>
                                    <div className={`rounded-lg p-2 ${kpi.bgColor} ${kpi.color}`}>
                                        <kpi.icon className="h-4 w-4" />
                                    </div>
                                </div>
                                <div className="mt-2 text-2xl font-bold text-gray-900">
                                    {kpi.value}
                                </div>
                                <div className={`mt-1 text-xs font-medium ${kpi.changeColor}`}>
                                    {kpi.sub || kpi.change}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-3 gap-6">
                    <Card className="col-span-2 border-none shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-lg font-semibold text-gray-900">
                                Payroll Cost Trend
                            </CardTitle>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4 text-gray-500" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={payrollTrendData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#E5E7EB"
                                        />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: "#6B7280", fontSize: 12 }}
                                            dy={10}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: "#6B7280", fontSize: 12 }}
                                            tickFormatter={(value) => `₹${value / 100000}L`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: "8px",
                                                border: "none",
                                                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                                            }}
                                            formatter={(value: number) => [
                                                `₹${value.toLocaleString()}`,
                                                "Cost",
                                            ]}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="cost"
                                            stroke="#6C63FF"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                                fill: "#6C63FF",
                                                strokeWidth: 2,
                                                stroke: "#fff",
                                            }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-lg font-semibold text-gray-900">
                                Attendance Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={attendanceData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#E5E7EB"
                                        />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: "#6B7280", fontSize: 12 }}
                                            dy={10}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: "#6B7280", fontSize: 12 }}
                                        />
                                        <Tooltip
                                            cursor={{ fill: "#F3F4F6" }}
                                            contentStyle={{
                                                borderRadius: "8px",
                                                border: "none",
                                                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                                            }}
                                        />
                                        <Legend
                                            iconType="circle"
                                            wrapperStyle={{ paddingTop: "20px" }}
                                        />
                                        <Bar
                                            dataKey="present"
                                            name="Present"
                                            fill="#10B981"
                                            radius={[4, 4, 0, 0]}
                                            barSize={12}
                                        />
                                        <Bar
                                            dataKey="absent"
                                            name="Absent"
                                            fill="#EF4444"
                                            radius={[4, 4, 0, 0]}
                                            barSize={12}
                                        />
                                        <Bar
                                            dataKey="late"
                                            name="Late"
                                            fill="#F59E0B"
                                            radius={[4, 4, 0, 0]}
                                            barSize={12}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    )
}
