import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Compass, Layers, Building2, Ticket } from "lucide-react"

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Grant Explorer', href: '/grants', icon: Compass },
    { name: 'Pipeline', href: '/pipeline', icon: Layers },
    { name: 'Organization', href: '/organization', icon: Building2 },
]

export function Sidebar() {
    const location = useLocation()

    return (
        <div className="flex flex-col w-64 border-r bg-card h-screen sticky top-0">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
                    <Ticket className="h-6 w-6 text-indigo-600" />
                    GrantIntel
                </h1>
            </div>
            <nav className="flex-1 px-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = location.pathname.startsWith(item.href)
                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>
            <div className="p-4 border-t">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium text-xs">
                        SC
                    </div>
                    <div className="text-sm">
                        <p className="font-medium">Sarah Chen</p>
                        <p className="text-xs text-muted-foreground">Horizon Impact</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
