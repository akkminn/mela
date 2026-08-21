import type { FormEvent } from "react"

import { useAuthViewModel } from "@/pages/Auth/useAuthViewModel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function AuthView() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel()

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    void handleSubmit()
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-8">
      <h1 className="font-heading text-3xl font-medium text-foreground">
        {mode === "login" ? "Login" : "Create Account"}
      </h1>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium text-foreground">
            Password
          </label>
          <Input
            id="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {mode === "login" ? "Login" : "Create Account"}
        </Button>
      </form>

      <button
        type="button"
        onClick={toggleMode}
        className="mt-4 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        {mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
      </button>
    </main>
  )
}

export { AuthView }
