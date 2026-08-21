import { useEffect, useState, type FormEvent } from "react"
import { Link, NavLink, useNavigate, useSearchParams } from "react-router"
import { LogOut, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useAuth } from "@/context/AuthContext"

function Header() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "")
  const { user, logout } = useAuth()

  useEffect(() => {
    setSearchTerm(searchParams.get("q") ?? "")
  }, [searchParams])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = searchTerm.trim()
    navigate(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/")
  }

  async function handleLogout() {
    await logout()
    navigate("/")
  }

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-4">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-foreground transition-colors hover:text-foreground/80"
        >
          Mela
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isActive && "bg-muted text-foreground"
              )
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isActive && "bg-muted text-foreground"
              )
            }
          >
            Favourites
          </NavLink>
        </nav>

        <form
          onSubmit={handleSubmit}
          className="ml-auto flex w-full max-w-xs items-center gap-2"
        >
          <Input
            type="search"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button type="submit" size="icon" className="shrink-0">
            <Search />
            <span className="sr-only">Search</span>
          </Button>
        </form>

        {user && (
          <Button variant="ghost" size="icon" className="shrink-0" onClick={handleLogout}>
            <LogOut />
            <span className="sr-only">Logout</span>
          </Button>
        )}
      </div>
    </header>
  )
}

export { Header }
