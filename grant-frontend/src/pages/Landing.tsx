import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, ShieldCheck, Zap } from "lucide-react"

export default function Landing() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-6 h-16 flex items-center justify-between border-b">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <Globe className="h-6 w-6 text-indigo-600" />
                    <span>GrantIntel</span>
                </div>
                <nav className="flex gap-6 text-sm font-medium">
                    <a href="#" className="text-muted-foreground hover:text-foreground">Features</a>
                    <a href="#" className="text-muted-foreground hover:text-foreground">Pricing</a>
                    <a href="#" className="text-muted-foreground hover:text-foreground">About</a>
                </nav>
                <div className="flex gap-4">
                    <Button variant="ghost">Log in</Button>
                    <Link to="/dashboard">
                        <Button>Get Started <ArrowRight className="ml-2 h-4 w-4" /></Button>
                    </Link>
                </div>
            </header>
            <main className="flex-1">
                <section className="py-24 px-6 text-center space-y-8 max-w-4xl mx-auto">
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-primary">
                        Secure Funding for Your <span className="text-indigo-600">Global Impact</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        The AI-powered platform that matches your organization with the right grants,
                        automates eligibility checks, and streamlines your entire application pipeline.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/dashboard">
                            <Button size="lg" className="h-12 px-8 text-lg">Start Free Trial</Button>
                        </Link>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                            Book Demo
                        </Button>
                    </div>
                </section>

                <section className="py-20 bg-muted/50">
                    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                            <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                                <Zap className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold">Instant Matching</h3>
                            <p className="text-muted-foreground">
                                Our algorithm scans thousands of opportunities daily to find the ones that match
                                your mission, location, and funding needs.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold">Eligibility Engine</h3>
                            <p className="text-muted-foreground">
                                Stop wasting time on grants you can't win. We analyze requirements against
                                your profile to predict success probability.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                                <Globe className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold">Global Database</h3>
                            <p className="text-muted-foreground">
                                Access funding sources from 150+ countries, including government, private
                                foundations, and corporate CSR programs.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="py-8 text-center text-sm text-muted-foreground border-t">
                © 2026 Grant Intelligence Platform. All rights reserved.
            </footer>
        </div>
    )
}
