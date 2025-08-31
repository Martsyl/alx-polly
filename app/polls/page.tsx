"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Poll } from "@/app/types"

export default function PollsPage() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch polls from API
    const fetchPolls = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock data for now
        const mockPolls: Poll[] = [
          {
            id: "1",
            title: "What's your favorite programming language?",
            description: "Let's see what the community prefers",
            options: [
              {
                id: "1-1",
                text: "JavaScript",
                pollId: "1",
                votes: [{ id: "v1", pollId: "1", optionId: "1-1", userId: "user1", createdAt: new Date() }],
                createdAt: new Date()
              },
              {
                id: "1-2",
                text: "Python",
                pollId: "1",
                votes: [{ id: "v2", pollId: "1", optionId: "1-2", userId: "user2", createdAt: new Date() }],
                createdAt: new Date()
              },
              {
                id: "1-3",
                text: "TypeScript",
                pollId: "1",
                votes: [],
                createdAt: new Date()
              }
            ],
            createdBy: "user1",
            isActive: true,
            allowMultipleVotes: false,
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: "2",
            title: "Best framework for web development?",
            description: "Share your experience",
            options: [
              {
                id: "2-1",
                text: "React",
                pollId: "2",
                votes: [{ id: "v3", pollId: "2", optionId: "2-1", userId: "user3", createdAt: new Date() }],
                createdAt: new Date()
              },
              {
                id: "2-2",
                text: "Vue",
                pollId: "2",
                votes: [],
                createdAt: new Date()
              },
              {
                id: "2-3",
                text: "Angular",
                pollId: "2",
                votes: [],
                createdAt: new Date()
              }
            ],
            createdBy: "user2",
            isActive: true,
            allowMultipleVotes: true,
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]
        
        setPolls(mockPolls)
      } catch (error) {
        console.error("Failed to fetch polls:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPolls()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-lg">Loading polls...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Browse Polls</h1>
          <Link href="/polls/create">
            <Button>Create New Poll</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {polls.map((poll) => (
            <Card key={poll.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="line-clamp-2">{poll.title}</CardTitle>
                {poll.description && (
                  <CardDescription className="line-clamp-2">
                    {poll.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {poll.options.length} options • {poll.options.reduce((sum, opt) => sum + opt.votes.length, 0)} total votes
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Created {new Date(poll.createdAt).toLocaleDateString()}
                  </p>
                  {poll.allowMultipleVotes && (
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Multiple votes allowed
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <Link href={`/polls/${poll.id}`}>
                    <Button className="w-full">View Poll</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {polls.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No polls found</h3>
            <p className="text-gray-600 mb-4">Be the first to create a poll!</p>
            <Link href="/polls/create">
              <Button>Create Your First Poll</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
