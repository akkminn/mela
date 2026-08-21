import { Heart } from "lucide-react"
import { Link } from "react-router"

import type { Recipe } from "@/types/recipe"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RecipeCardProps {
  recipe: Recipe
  isFavourite?: boolean
  onToggleFavourite?: () => void
}

function RecipeCard({ recipe, isFavourite = false, onToggleFavourite }: RecipeCardProps) {
  return (
    <Card className="group gap-0 overflow-hidden border-t-4 border-t-primary py-0 shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/recipe/${recipe.idMeal}`} className="block overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="border-t border-dashed border-border" />

      <CardHeader className="gap-1.5">
        <CardTitle className="text-lg leading-tight">
          <Link
            to={`/recipe/${recipe.idMeal}`}
            className="transition-colors hover:text-primary"
          >
            {recipe.strMeal}
          </Link>
        </CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center rounded-full bg-secondary/15 px-2 py-0.5 font-medium tracking-wide text-secondary uppercase">
            {recipe.strCategory}
          </span>
          <span className="text-muted-foreground">{recipe.strArea}</span>
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleFavourite}
            aria-pressed={isFavourite}
            className="text-muted-foreground hover:text-favourite"
          >
            <Heart className={cn("transition-colors", isFavourite && "fill-favourite text-favourite")} />
            <span className="sr-only">
              {isFavourite ? "Remove from favourites" : "Add to favourites"}
            </span>
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  )
}

export { RecipeCard }
