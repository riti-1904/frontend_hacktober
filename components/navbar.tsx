import Link from "next/link"
import { Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold group">
          <Code2 className="h-6 w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
          <span className="text-foreground">CodeTurtle</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/analyze" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Analyze
          </Link>
          <Link href="/reports" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Reports
          </Link>
          <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Docs
          </Link>
        </div>

        <Button asChild size="sm">
          <Link href="/analyze">Get Started</Link>
        </Button>
      </div>
    </nav>
  )
}
