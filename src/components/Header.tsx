import { Link, NavLink } from "react-router"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

function Header() {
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
          onSubmit={(e) => e.preventDefault()}
          className="ml-auto flex w-full max-w-xs items-center gap-2"
        >
          <Input type="search" placeholder="Search recipes..." />
          <Button type="submit" size="icon" className="shrink-0">
            <Search />
            <span className="sr-only">Search</span>
          </Button>
        </form>
      </div>
    </header>
  )
}

export { Header }
