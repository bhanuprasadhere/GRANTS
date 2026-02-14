import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { Application } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { GripVertical } from "lucide-react"

const STAGES = [
    { id: 'discovered', label: 'Discovered', color: 'bg-gray-100' },
    { id: 'reviewing', label: 'Reviewing', color: 'bg-blue-50' },
    { id: 'drafting', label: 'Drafting', color: 'bg-yellow-50' },
    { id: 'submitted', label: 'Submitted', color: 'bg-purple-50' },
    { id: 'approved', label: 'Approved', color: 'bg-green-50' }
]

export default function Pipeline() {
    const [applications, setApplications] = useState<Application[]>([])

    useEffect(() => {
        api.getApplications().then(setApplications)
    }, [])

    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Application Pipeline</h1>
                <p className="text-muted-foreground">Manage your grant submissions across all stages.</p>
            </div>

            <div className="flex-1 flex gap-4 overflow-x-auto pb-4">
                {STAGES.map((stage) => (
                    <div key={stage.id} className={`flex-1 min-w-[300px] rounded-lg p-4 ${stage.color}`}>
                        <h3 className="font-semibold mb-4 flex items-center justify-between">
                            {stage.label}
                            <Badge variant="secondary" className="bg-white">
                                {applications.filter(a => a.stage === stage.id).length}
                            </Badge>
                        </h3>
                        <div className="space-y-3">
                            {applications.filter(a => a.stage === stage.id).map((app) => (
                                <Card key={app.id} className="cursor-grab hover:shadow-md transition-shadow">
                                    <CardHeader className="p-4 pb-2">
                                        <div className="flex justify-between items-start">
                                            <Badge variant="outline" className="text-[10px]">{app.fundingOrganization}</Badge>
                                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                        <CardTitle className="text-sm font-medium leading-tight mt-2">
                                            {app.grantTitle}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4 pt-2">
                                        <div className="text-xs text-muted-foreground mb-2">
                                            Requested: ${app.requestedAmount.toLocaleString()}
                                        </div>
                                        <div className="flex justify-between items-center mt-3">
                                            <div className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold">
                                                {app.assignee.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${app.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                                }`}>
                                                {app.priority}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
