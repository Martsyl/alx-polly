import { useState, useEffect } from "react"
import { Poll } from "@/app/types"

export function usePoll(pollId: string) {
  const [poll, setPoll] = useState<Poll | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPoll = async () => {
    if (!pollId) return
    
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch(`/api/polls/${pollId}`)
      const data = await response.json()
      
      if (data.success) {
        setPoll(data.poll)
      } else {
        setError(data.message || "Failed to fetch poll")
      }
    } catch (err) {
      setError("Failed to fetch poll")
    } finally {
      setIsLoading(false)
    }
  }

  const vote = async (optionId: string) => {
    try {
      const response = await fetch(`/api/polls/${pollId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ optionId }),
      })
      
      const data = await response.json()
      
      if (data.success) {
        // Refresh poll data
        await fetchPoll()
        return true
      } else {
        throw new Error(data.message || "Failed to vote")
      }
    } catch (err) {
      throw err
    }
  }

  useEffect(() => {
    fetchPoll()
  }, [pollId])

  return {
    poll,
    isLoading,
    error,
    fetchPoll,
    vote,
  }
}
