import { Sidebar } from "@/components/layout/Sidebar"
import { Header } from "@/components/layout/Header"

interface DashboardLayoutProps {
    children: React.ReactNode
    title: string
    breadcrumb?: string
}

export default function DashboardLayout({
    children,
    title,
    breadcrumb,
}: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[#F7F7FB]">
            <Sidebar />
            <div className="ml-64 flex min-h-screen flex-col">
                <Header title={title} breadcrumb={breadcrumb} />
                <main className="flex-1 p-8">
                    <div className="mx-auto max-w-7xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
