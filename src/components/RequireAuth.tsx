import type { ReactNode } from "react"
import { Navigate } from "react-router"

import { useAuth } from "@/context/AuthContext"

interface AuthGateProps {
  children: ReactNode
}

function RequireAuth({ children }: AuthGateProps) {
  const { user, authLoading } = useAuth()

  if (authLoading) {
    return (
      <p className="mx-auto max-w-5xl px-4 py-8 text-muted-foreground">Loading...</p>
    )
  }

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  return <>{children}</>
}

function RedirectIfAuthenticated({ children }: AuthGateProps) {
  const { user, authLoading } = useAuth()

  if (authLoading) {
    return (
      <p className="mx-auto max-w-5xl px-4 py-8 text-muted-foreground">Loading...</p>
    )
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export { RequireAuth, RedirectIfAuthenticated }
