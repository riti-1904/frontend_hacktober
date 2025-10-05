import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Eye, Lock, GitPullRequest, AlertTriangle, Code2 } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-grid-pattern">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            <Shield className="h-4 w-4" />
            AI-Powered Security Analysis
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
            Secure your code before it ships
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Empower your development team with AI-driven vulnerability detection. Analyze pull requests and repositories
            in seconds, ensuring security remains at the forefront.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="text-base">
              <Link href="/analyze">
                <Shield className="mr-2 h-5 w-5" />
                Start Analysis
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base bg-transparent">
              <Link href="/docs">View Documentation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="text-center border-border/50 hover:border-primary/30 transition-colors">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-primary">99.2%</CardTitle>
              <CardDescription className="text-base">Detection Accuracy</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-border/50 hover:border-primary/30 transition-colors">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-primary">{"<"}3s</CardTitle>
              <CardDescription className="text-base">Average Scan Time</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-border/50 hover:border-primary/30 transition-colors">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-primary">50+</CardTitle>
              <CardDescription className="text-base">Vulnerability Types</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-balance">Built for modern development teams</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Comprehensive security analysis powered by advanced AI models
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Detection</CardTitle>
                <CardDescription className="leading-relaxed">
                  Identify vulnerabilities instantly as code is committed. Get immediate feedback on security issues.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <GitPullRequest className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>PR Analysis</CardTitle>
                <CardDescription className="leading-relaxed">
                  Automatically scan pull requests before merging. Prevent vulnerable code from reaching production.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Deep Code Inspection</CardTitle>
                <CardDescription className="leading-relaxed">
                  AI-powered analysis goes beyond pattern matching to understand code context and logic flows.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Risk Scoring</CardTitle>
                <CardDescription className="leading-relaxed">
                  Get clear severity ratings for each vulnerability. Prioritize fixes based on actual risk.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Lightning Fast</CardTitle>
                <CardDescription className="leading-relaxed">
                  Analyze entire repositories in seconds. No waiting, no bottlenecks in your CI/CD pipeline.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Actionable Reports</CardTitle>
                <CardDescription className="leading-relaxed">
                  Detailed remediation guidance for every issue. Fix vulnerabilities with confidence.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to secure your codebase?</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Start analyzing your GitHub repositories and pull requests today. No credit card required.
            </p>
            <Button asChild size="lg" className="text-base">
              <Link href="/analyze">
                <Shield className="mr-2 h-5 w-5" />
                Analyze Your First PR
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Code2 className="h-4 w-4 text-primary" />
              <span>© 2025 CodeTurtle. Built for secure development.</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
