import Link from "next/link"
import { Button } from "@/app/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">ALX Polling</h1>
          <nav className="flex items-center gap-4">
            <Link href="/polls">
              <Button variant="ghost">Browse Polls</Button>
            </Link>
            <Link href="/polls/create">
              <Button variant="ghost">Create Poll</Button>
            </Link>
            <Link href="/login">
              <Button>Sign In</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-8 max-w-2xl mx-auto px-4">
          <h2 className="text-5xl font-bold tracking-tight">
            Create and Vote on Polls
          </h2>
          <p className="text-xl text-muted-foreground">
            Build engaging polls, gather opinions, and make decisions together. 
            Simple, fast, and powerful polling for everyone.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/polls">
              <Button size="lg">Browse Polls</Button>
            </Link>
            <Link href="/polls/create">
              <Button size="lg" variant="outline">Create Your First Poll</Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 ALX Polling App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
