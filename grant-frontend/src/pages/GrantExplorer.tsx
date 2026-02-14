import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "@/lib/api"
import type { Grant } from "@/lib/types"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Search, Filter, ArrowRight } from "lucide-react"

export default function GrantExplorer() {
    const [grants, setGrants] = useState<Grant[]>([])
    const [search, setSearch] = useState("")

    useEffect(() => {
        const params = new URLSearchParams()
        if (search) params.append('search', search)
        api.getGrants(params).then(setGrants)
    }, [search])

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Grant Explorer</h1>
                    <p className="text-muted-foreground">Discover and apply for funding opportunities.</p>
                </div>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" /> Filters
                </Button>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by keyword, focus area, or organization..."
                        className="pl-9"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="border rounded-md">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 border-b">
                        <tr>
                            <th className="p-4 font-medium">Grant Name</th>
                            <th className="p-4 font-medium">Funder</th>
                            <th className="p-4 font-medium">Focus Area</th>
                            <th className="p-4 font-medium">Amount</th>
                            <th className="p-4 font-medium">Deadline</th>
                            <th className="p-4 font-medium">Match</th>
                            <th className="p-4 font-medium"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {grants.map((grant) => (
                            <tr key={grant.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                                <td className="p-4 font-medium">{grant.grantTitle}</td>
                                <td className="p-4">{grant.fundingOrganization}</td>
                                <td className="p-4">
                                    <Badge variant="secondary">{grant.focusArea}</Badge>
                                </td>
                                <td className="p-4">${grant.fundingAmount.toLocaleString()}</td>
                                <td className="p-4">{grant.applicationDeadline}</td>
                                <td className="p-4">
                                    <span className={`font-bold ${grant.matchScore > 80 ? 'text-green-600' :
                                        grant.matchScore > 60 ? 'text-yellow-600' : 'text-red-600'
                                        }`}>
                                        {grant.matchScore}%
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <Link to={`/grants/${grant.id}`}>
                                        <Button size="sm" variant="ghost">View <ArrowRight className="ml-2 h-4 w-4" /></Button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
