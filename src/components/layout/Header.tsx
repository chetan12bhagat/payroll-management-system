import { Bell, Search, ChevronDown, CheckCheck, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface HeaderProps {
    title: string
    breadcrumb?: string
}

const notifications = [
    {
        id: 1,
        title: "New Leave Request",
        message: "Sarah Smith requested annual leave",
        time: "5 min ago",
        unread: true,
    },
    {
        id: 2,
        title: "Payroll Processed",
        message: "September payroll has been finalized",
        time: "1 hour ago",
        unread: false,
    },
    {
        id: 3,
        title: "System Update",
        message: "PayrollPro will be under maintenance at 2 AM",
        time: "1 day ago",
        unread: false,
    },
]

export function Header({ title, breadcrumb }: HeaderProps) {
    const unreadCount = notifications.filter(n => n.unread).length

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-8">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                {breadcrumb && (
                    <span className="text-sm text-gray-500">{breadcrumb}</span>
                )}
            </div>

            <div className="flex items-center gap-6">
                <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                        placeholder="Search employees, payroll, or payslips..."
                        className="pl-10"
                    />
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5 text-gray-500" />
                            {unreadCount > 0 && (
                                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                        <DropdownMenuLabel className="flex items-center justify-between font-normal">
                            <span className="font-bold">Notifications</span>
                            <span className="text-xs text-muted-foreground hover:text-primary cursor-pointer">Mark all read</span>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.map((notification) => (
                                <DropdownMenuItem key={notification.id} className="cursor-pointer flex-col items-start gap-1 p-3">
                                    <div className="flex w-full items-start justify-between gap-2">
                                        <p className={cn("text-sm font-medium leading-none", notification.unread && "font-bold text-black")}>
                                            {notification.title}
                                        </p>
                                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                                            {notification.time}
                                        </span>
                                    </div>
                                    <p className="line-clamp-2 text-xs text-muted-foreground">
                                        {notification.message}
                                    </p>
                                    {notification.unread && (
                                        <div className="mt-1 flex items-center gap-1">
                                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500" />
                                            <span className="text-[10px] text-blue-500 font-medium">New</span>
                                        </div>
                                    )}
                                </DropdownMenuItem>
                            ))}
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="justify-center text-center text-xs font-medium text-primary cursor-pointer">
                            View all notifications
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-2 rounded-full pl-1 pr-3 focus-visible:ring-0">
                            <Avatar className="h-9 w-9 border-2 border-white shadow-sm transition-transform hover:scale-105">
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <ChevronDown className="h-4 w-4 text-gray-500" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80 p-4">
                        <DropdownMenuLabel className="mb-2 text-center text-sm font-normal text-muted-foreground">
                            Who's working?
                        </DropdownMenuLabel>

                        <div className="mb-4 grid grid-cols-3 gap-2">
                            {/* Profile 1 */}
                            <div className="group cursor-pointer flex flex-col items-center gap-2">
                                <Avatar className="h-14 w-14 border-2 border-transparent ring-2 ring-primary ring-offset-2 transition-all group-hover:scale-105">
                                    <AvatarImage src="https://github.com/shadcn.png" />
                                    <AvatarFallback>JD</AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium group-hover:text-primary">John Doe</span>
                            </div>

                            {/* Profile 2 */}
                            <div className="group cursor-pointer flex flex-col items-center gap-2">
                                <Avatar className="h-14 w-14 border-2 border-transparent ring-1 ring-gray-200 transition-all group-hover:scale-105 group-hover:ring-primary">
                                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                                    <AvatarFallback>AM</AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium text-muted-foreground group-hover:text-primary">Admin</span>
                            </div>

                            {/* Add Profile */}
                            <div className="group cursor-pointer flex flex-col items-center gap-2">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-gray-300 bg-gray-50 transition-all group-hover:border-primary group-hover:bg-primary/5">
                                    <Plus className="h-6 w-6 text-gray-400 group-hover:text-primary" />
                                </div>
                                <span className="text-xs font-medium text-muted-foreground group-hover:text-primary">Add Profile</span>
                            </div>
                        </div>

                        <div className="mb-2 flex justify-center">
                            <Button variant="outline" size="sm" className="h-8 text-xs">
                                Manage Profiles
                            </Button>
                        </div>

                        <DropdownMenuSeparator />
                        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Account</DropdownMenuLabel>
                        <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">Help Center</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-700">
                            Log Out of PayrollPro
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
