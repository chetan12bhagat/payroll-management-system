"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Users,
    CalendarCheck,
    Coffee,
    Banknote,
    FileText,
    BarChart3,
    Settings,
    HelpCircle,
    LifeBuoy,
    Plus,
    LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Users, label: "Employees", href: "/employees" },
    { icon: CalendarCheck, label: "Attendance", href: "/attendance" },
    { icon: Coffee, label: "Leaves", href: "/leaves" },
    { icon: Banknote, label: "Payroll", href: "/payroll" },
    { icon: FileText, label: "Payslips", href: "/payslips" },
    { icon: BarChart3, label: "Reports", href: "/reports" },
    { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()

    const handleLogout = () => {
        // Here you would typically clear auth tokens
        router.push("/login")
    }

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-white">
            <div className="flex h-full flex-col justify-between p-4">
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                            P
                        </div>
                        <span className="text-xl font-bold text-gray-900">PayrollPro</span>
                    </div>

                    <Button className="w-full justify-start gap-2" size="lg">
                        <Plus className="h-4 w-4" />
                        Create New
                    </Button>

                    <nav className="space-y-1">
                        {sidebarItems.map((item) => {
                            const isActive = pathname.startsWith(item.href)
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                        isActive
                                            ? "bg-primary/10 text-primary"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                    )}
                                >
                                    <item.icon className="h-5 w-5" />
                                    {item.label}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                <div className="space-y-4 border-t pt-4">
                    <div className="space-y-1">
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        >
                            <HelpCircle className="h-5 w-5" />
                            Help
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                        >
                            <LifeBuoy className="h-5 w-5" />
                            Support Center
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                            <LogOut className="h-5 w-5" />
                            Log Out
                        </button>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                            R
                        </div>
                        <div className="overflow-hidden">
                            <p className="truncate text-sm font-medium text-gray-900">
                                Royal Workspace
                            </p>
                            <p className="truncate text-xs text-gray-500">
                                admin@royal.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}
