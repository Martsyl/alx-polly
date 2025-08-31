"use client"

import { useState } from "react"
import Link from "next/link"
import { CreatePollForm } from "@/app/components/polls/create-poll-form"
import { CreatePollData } from "@/app/types"

export default function CreatePollPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleCreatePoll = async (data: CreatePollData) => {
    setIsLoading(true)
    try {
      // TODO: Implement actual poll creation logic
      console.log("Creating poll:", data)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Redirect to the new poll or polls list
      console.log("Poll created successfully!")
    } catch (error) {
      console.error("Failed to create poll:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Create New Poll</h1>
          <Link href="/polls">
            <button className="text-gray-600 hover:text-gray-900">
              ← Back to Polls
            </button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
          <CreatePollForm onSubmit={handleCreatePoll} isLoading={isLoading} />
        </div>
      </main>
    </div>
  )
}
