"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { PollCard } from "@/app/components/polls/poll-card"
import { Poll } from "@/app/types"

export default function PollDetailPage() {
  const params = useParams()
  const pollId = params.id as string
  
  const [poll, setPoll] = useState<Poll | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [userVotes, setUserVotes] = useState<string[]>([])

  useEffect(() => {
    // TODO: Fetch poll details from API
    const fetchPoll = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock data for now
        const mockPoll: Poll = {
          id: pollId,
          title: "What's your favorite programming language?",
          description: "Let's see what the community prefers",
          options: [
            {
              id: "1-1",
              text: "JavaScript",
              pollId: pollId,
              votes: [{ id: "v1", pollId: pollId, optionId: "1-1", userId: "user1", createdAt: new Date() }],
              createdAt: new Date()
            },
            {
              id: "1-2",
              text: "Python",
              pollId: pollId,
              votes: [{ id: "v2", pollId: pollId, optionId: "1-2", userId: "user2", createdAt: new Date() }],
              createdAt: new Date()
            },
            {
              id: "1-3",
              text: "TypeScript",
              pollId: pollId,
              votes: [],
              createdAt: new Date()
            }
          ],
          createdBy: "user1",
          isActive: true,
          allowMultipleVotes: false,
          createdAt: new Date(),
          updatedAt: new Date()
        }
        
        setPoll(mockPoll)
      } catch (error) {
        console.error("Failed to fetch poll:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (pollId) {
      fetchPoll()
    }
  }, [pollId])

  const handleVote = async (optionId: string) => {
    try {
      // TODO: Implement actual voting logic
      console.log("Voting for option:", optionId)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Update local state
      setUserVotes(prev => {
        if (poll?.allowMultipleVotes) {
          return prev.includes(optionId) 
            ? prev.filter(id => id !== optionId)
            : [...prev, optionId]
        } else {
          return [optionId]
        }
      })
    } catch (error) {
      console.error("Failed to vote:", error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-lg">Loading poll...</p>
        </div>
      </div>
    )
  }

  if (!poll) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Poll not found</h2>
          <p className="text-gray-600 mb-4">The poll you're looking for doesn't exist.</p>
          <Link href="/polls">
            <button className="text-blue-600 hover:text-blue-500">
              ← Back to Polls
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Poll Details</h1>
          <Link href="/polls">
            <button className="text-gray-600 hover:text-gray-900">
              ← Back to Polls
            </button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <PollCard 
            poll={poll} 
            onVote={handleVote} 
            userVotes={userVotes}
          />
        </div>
      </main>
    </div>
  )
}
