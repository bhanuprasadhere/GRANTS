import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { Organization } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Mail, Phone, Globe, FileCheck } from "lucide-react"

export default function OrgProfile() {
    const [org, setOrg] = useState<Organization | null>(null)

    useEffect(() => {
        api.getOrganization().then(setOrg)
    }, [])

    if (!org) return <div className="p-8">Loading profile...</div>

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold">
                    {org.name[0]}
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{org.name}</h1>
                    <div className="flex gap-4 mt-2 text-muted-foreground">
                        <span className="flex items-center gap-1"><Building2 className="h-4 w-4" /> {org.type}</span>
                        <span className="flex items-center gap-1"><Globe className="h-4 w-4" /> {org.website.replace('https://', '')}</span>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle>About</CardTitle></CardHeader>
                        <CardContent>
                            <p className="leading-relaxed">{org.mission}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {org.sectors.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}
                            </div>
                        </CardContent>
                    </Card>

                    <Tabs defaultValue="team">
                        <TabsList>
                            <TabsTrigger value="team">Team</TabsTrigger>
                            <TabsTrigger value="docs">Compliance</TabsTrigger>
                        </TabsList>
                        <TabsContent value="team" className="mt-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                {org.teamMembers.map((member) => (
                                    <Card key={member.email}>
                                        <CardContent className="p-4 flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                                                {member.avatar}
                                            </div>
                                            <div>
                                                <p className="font-medium">{member.name}</p>
                                                <p className="text-sm text-muted-foreground">{member.role}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="docs" className="mt-4">
                            <Card>
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between p-4 border rounded-md mb-2">
                                        <div className="flex items-center gap-3">
                                            <FileCheck className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="font-medium">IRS Determination Letter</p>
                                                <p className="text-xs text-muted-foreground">Verified on 2024-01-15</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Active</Badge>
                                    </div>
                                    <div className="flex items-center justify-between p-4 border rounded-md">
                                        <div className="flex items-center gap-3">
                                            <FileCheck className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="font-medium">Audited Financials 2024</p>
                                                <p className="text-xs text-muted-foreground">Uploaded on 2025-03-10</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Active</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Impact Stats</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span>Success Rate</span>
                                <span className="font-bold text-green-600">{org.stats.successRate}%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Total Grants Won</span>
                                <span className="font-bold">{org.stats.approved}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Funding Secured</span>
                                <span className="font-bold">${(org.stats.totalFundingReceived / 1000000).toFixed(1)}M</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Contact</CardTitle></CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                {org.email}
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                {org.phone}
                            </div>
                            <div className="flex items-center gap-3">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                                {org.address.city}, {org.address.country}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
