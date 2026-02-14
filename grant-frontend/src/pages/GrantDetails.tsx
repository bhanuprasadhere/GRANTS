import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { api } from "@/lib/api"
import type { Grant } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, DollarSign, Globe, CheckCircle, ArrowRight } from "lucide-react"

export default function GrantDetails() {
    const { id } = useParams<{ id: string }>()
    const [grant, setGrant] = useState<Grant | null>(null)

    useEffect(() => {
        if (id) api.getGrant(id).then(setGrant)
    }, [id])

    if (!grant) return <div className="p-8">Loading grant details...</div>

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{grant.grantType}</Badge>
                        <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-none">
                            {grant.focusArea}
                        </Badge>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">{grant.grantTitle}</h1>
                    <p className="text-xl text-muted-foreground">{grant.fundingOrganization}</p>
                </div>
                <Button size="lg">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>

            <div className="grid grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <DollarSign className="h-8 w-8 text-indigo-600 mb-2" />
                        <p className="text-sm text-muted-foreground">Funding Amount</p>
                        <p className="font-bold text-lg">${grant.fundingAmount.toLocaleString()}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <Calendar className="h-8 w-8 text-indigo-600 mb-2" />
                        <p className="text-sm text-muted-foreground">Deadline</p>
                        <p className="font-bold text-lg">{grant.applicationDeadline}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <Globe className="h-8 w-8 text-indigo-600 mb-2" />
                        <p className="text-sm text-muted-foreground">Geography</p>
                        <p className="font-bold text-lg">{grant.geographicCoverage}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <CheckCircle className="h-8 w-8 text-green-600 mb-2" />
                        <p className="text-sm text-muted-foreground">Match Score</p>
                        <p className="font-bold text-lg text-green-700">{grant.matchScore}%</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0">
                    <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent">
                        Overview
                    </TabsTrigger>
                    <TabsTrigger value="eligibility" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent">
                        Eligibility
                    </TabsTrigger>
                    <TabsTrigger value="requirements" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent">
                        Requirements
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="py-6">
                    <Card>
                        <CardHeader><CardTitle>Description</CardTitle></CardHeader>
                        <CardContent>
                            <p className="leading-relaxed">{grant.description}</p>
                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold mb-2">Funding Range</h4>
                                    <p className="text-muted-foreground">{grant.fundingRange}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">Duration</h4>
                                    <p className="text-muted-foreground">{grant.duration}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="eligibility" className="py-6">
                    <Card>
                        <CardHeader><CardTitle>Eligibility Criteria</CardTitle></CardHeader>
                        <CardContent>
                            <p>{grant.eligibilityCriteria}</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="requirements" className="py-6">
                    <Card>
                        <CardHeader><CardTitle>Application Requirements</CardTitle></CardHeader>
                        <CardContent>
                            <ul className="list-disc pl-5 space-y-2">
                                {grant.requirements.map((req, index) => (
                                    <li key={index}>{req}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
