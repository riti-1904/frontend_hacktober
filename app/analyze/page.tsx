"use client"

import type React from "react"
import { AlertTriangle } from "lucide-react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2, Loader2, Shield } from "lucide-react"
import { VulnerabilityCard } from "@/components/vulnerability-card"
import { RiskScoreChart } from "@/components/risk-score-chart"

export default function AnalyzePage() {
  const [prUrl, setPrUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsAnalyzing(true)

    // Simulate API call
    setTimeout(() => {
      // Mock results for demonstration
      setResults({
        prUrl,
        riskScore: 7.2,
        vulnerabilities: [
          {
            id: "1",
            title: "SQL Injection Vulnerability",
            severity: "critical",
            description: "User input is directly concatenated into SQL query without sanitization",
            file: "src/api/users.ts",
            line: 42,
            remediation: "Use parameterized queries or an ORM to prevent SQL injection attacks",
          },
          {
            id: "2",
            title: "Hardcoded API Key",
            severity: "high",
            description: "API key found in source code",
            file: "src/config/api.ts",
            line: 15,
            remediation: "Move sensitive credentials to environment variables",
          },
          {
            id: "3",
            title: "Missing Input Validation",
            severity: "medium",
            description: "User input not validated before processing",
            file: "src/components/form.tsx",
            line: 78,
            remediation: "Implement input validation using a schema validator like Zod",
          },
          {
            id: "4",
            title: "Insecure Random Number Generation",
            severity: "low",
            description: "Using Math.random() for security-sensitive operations",
            file: "src/utils/token.ts",
            line: 23,
            remediation: "Use crypto.randomBytes() for cryptographically secure random values",
          },
        ],
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  const demoExamples = ["https://github.com/vercel/next.js/pull/12345", "https://github.com/facebook/react/pull/67890"]

  return (
    <main className="min-h-screen pt-24 pb-20 bg-grid-pattern">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-6">
            <Shield className="h-4 w-4" />
            AI-Powered Analysis
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Analyze Pull Request</h1>
          <p className="text-lg text-muted-foreground text-balance">
            Enter a GitHub PR URL to scan for security vulnerabilities
          </p>
        </div>

        {/* Analysis Form */}
        <Card className="mb-8 border-border/50 hover:border-primary/30 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Pull Request URL
            </CardTitle>
            <CardDescription>Paste the full URL of the GitHub pull request you want to analyze</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAnalyze} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pr-url">GitHub PR URL</Label>
                <Input
                  id="pr-url"
                  type="url"
                  placeholder="https://github.com/owner/repo/pull/123"
                  value={prUrl}
                  onChange={(e) => setPrUrl(e.target.value)}
                  required
                  disabled={isAnalyzing}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button type="submit" disabled={isAnalyzing} className="flex-1">
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Analyze PR
                    </>
                  )}
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground">Try demo:</span>
                {demoExamples.map((example, i) => (
                  <Button
                    key={i}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPrUrl(example)}
                    disabled={isAnalyzing}
                  >
                    Example {i + 1}
                  </Button>
                ))}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Card className="mb-8 border-destructive/50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <h3 className="font-semibold text-destructive">Analysis Failed</h3>
                  <p className="text-sm text-muted-foreground mt-1">{error}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Display */}
        {results && (
          <div className="space-y-8 animate-fade-in">
            {/* Summary */}
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                      Analysis Complete
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Found {results.vulnerabilities.length} potential vulnerabilities
                    </CardDescription>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Pull Request</h3>
                    <p className="text-sm font-mono break-all bg-muted/50 p-3 rounded-lg border border-border/50">
                      {results.prUrl}
                    </p>
                  </div>
                  <div>
                    <RiskScoreChart score={results.riskScore} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vulnerabilities */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-primary" />
                Detected Vulnerabilities
              </h2>
              <div className="space-y-4">
                {results.vulnerabilities.map((vuln: any, index: number) => (
                  <div key={vuln.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                    <VulnerabilityCard vulnerability={vuln} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
