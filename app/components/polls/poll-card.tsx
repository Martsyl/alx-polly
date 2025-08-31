"use client"

import { useState } from "react"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Poll, PollOption } from "@/app/types"

interface PollCardProps {
  poll: Poll
  onVote: (optionId: string) => void
  userVotes?: string[]
  isLoading?: boolean
}

export function PollCard({ poll, onVote, userVotes = [], isLoading = false }: PollCardProps) {
  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes.length, 0)

  const getVotePercentage = (votes: number) => {
    if (totalVotes === 0) return 0
    return Math.round((votes / totalVotes) * 100)
  }

  const hasUserVoted = (optionId: string) => {
    return userVotes.includes(optionId)
  }

  const canVote = (optionId: string) => {
    if (poll.allowMultipleVotes) return true
    return userVotes.length === 0
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{poll.title}</CardTitle>
        {poll.description && (
          <CardDescription>{poll.description}</CardDescription>
        )}
        <div className="text-sm text-muted-foreground">
          Total votes: {totalVotes} • Created {new Date(poll.createdAt).toLocaleDateString()}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {poll.options.map((option) => {
          const voteCount = option.votes.length
          const percentage = getVotePercentage(voteCount)
          const voted = hasUserVoted(option.id)
          const canVoteForThis = canVote(option.id)

          return (
            <div key={option.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{option.text}</span>
                <span className="text-sm text-muted-foreground">
                  {voteCount} votes ({percentage}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={voted ? "default" : "outline"}
                  onClick={() => onVote(option.id)}
                  disabled={isLoading || !canVoteForThis}
                >
                  {voted ? "Voted" : "Vote"}
                </Button>
                {voted && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onVote(option.id)}
                    disabled={isLoading}
                  >
                    Change Vote
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
