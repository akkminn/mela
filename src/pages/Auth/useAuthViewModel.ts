import { useCallback, useState } from "react"

import { register, login } from "@/pages/Auth/AuthModel"

type AuthMode = "login" | "register"

function toReadableError(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

function useAuthViewModel() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [mode, setMode] = useState<AuthMode>("login")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async () => {
    setError(null)
    setLoading(true)
    try {
      if (mode === "login") {
        await login(email, password)
      } else {
        await register(email, password)
      }
      setPassword("")
    } catch (err) {
      setError(toReadableError(err, "Something went wrong. Please try again."))
    } finally {
      setLoading(false)
    }
  }, [mode, email, password])

  const toggleMode = useCallback(() => {
    setError(null)
    setMode((current) => (current === "login" ? "register" : "login"))
  }, [])

  return {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  }
}

export { useAuthViewModel }
