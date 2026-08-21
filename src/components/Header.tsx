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
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
        <Link
          to="/"
          className="font-heading text-2xl font-medium tracking-tight text-primary transition-colors hover:text-primary/80"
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
                isActive && "bg-primary/10 font-semibold text-primary hover:bg-primary/10 hover:text-primary"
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
                isActive && "bg-primary/10 font-semibold text-primary hover:bg-primary/10 hover:text-primary"
              )
            }
          >
            Favourites
          </NavLink>
        </nav>

        <form
          onSubmit={handleSubmit}
          className="order-last flex w-full items-center gap-2 sm:order-none sm:ml-auto sm:w-auto sm:max-w-xs"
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
