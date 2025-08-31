import { useState, useEffect } from "react"
import { Poll } from "@/app/types"

export function usePolls() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPolls = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch("/api/polls")
      const data = await response.json()
      
      if (data.success) {
        setPolls(data.polls)
      } else {
        setError(data.message || "Failed to fetch polls")
      }
    } catch (err) {
      setError("Failed to fetch polls")
    } finally {
      setIsLoading(false)
    }
  }

  const createPoll = async (pollData: any) => {
    try {
      const response = await fetch("/api/polls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pollData),
      })
      
      const data = await response.json()
      
      if (data.success) {
        // Refresh polls list
        await fetchPolls()
        return data.poll
      } else {
        throw new Error(data.message || "Failed to create poll")
      }
    } catch (err) {
      throw err
    }
  }

  useEffect(() => {
    fetchPolls()
  }, [])

  return {
    polls,
    isLoading,
    error,
    fetchPolls,
    createPoll,
  }
}
