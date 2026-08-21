import { Link } from "react-router"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4">
        <Link to="/" className="text-lg font-semibold text-foreground">
          Mela
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link to="/" className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <Link
            to="/favourites"
            className="text-muted-foreground hover:text-foreground"
          >
            Favourites
          </Link>
        </nav>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="ml-auto flex items-center gap-2"
        >
          <Input type="search" placeholder="Search recipes..." className="w-64" />
          <Button type="submit" size="icon">
            <Search />
            <span className="sr-only">Search</span>
          </Button>
        </form>
      </div>
    </header>
  )
}

export { Header }
