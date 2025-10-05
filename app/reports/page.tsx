import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield } from "lucide-react"

export default function ReportsPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Reports Dashboard</h1>
          <p className="text-lg text-muted-foreground">View historical analysis and vulnerability trends</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Coming Soon</CardTitle>
                <CardDescription>Comprehensive reporting features are under development</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The reports dashboard will include vulnerability trends, historical analysis data, and team performance
              metrics.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
