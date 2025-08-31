"use client"

import { useState } from "react"
import Link from "next/link"
import { RegisterForm } from "@/app/components/auth/register-form"

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (name: string, email: string, password: string) => {
    setIsLoading(true)
    try {
      // TODO: Implement actual registration logic
      console.log("Registration attempt:", { name, email, password })
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Redirect to login page or dashboard
    } catch (error) {
      console.error("Registration failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Create your account</h2>
          <p className="mt-2 text-sm text-gray-600">
            Join us and start creating polls
          </p>
        </div>
        
        <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
        
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 hover:text-blue-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
