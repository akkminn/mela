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
    <Card className="group h-full gap-0 overflow-hidden border-t-4 border-t-primary py-0 shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/recipe/${recipe.idMeal}`} className="block overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="border-t border-dashed border-border" />

      <CardHeader className="gap-1.5 pb-4">
        <CardTitle className="min-w-0 text-lg leading-tight">
          <Link
            to={`/recipe/${recipe.idMeal}`}
            title={recipe.strMeal}
            className="block truncate transition-colors hover:text-primary"
          >
            {recipe.strMeal}
          </Link>
        </CardTitle>
        <CardDescription className="flex flex-nowrap items-center gap-2 overflow-hidden text-xs">
          <span className="inline-flex shrink-0 items-center rounded-full bg-secondary/15 px-2 py-0.5 font-medium tracking-wide text-secondary uppercase">
            {recipe.strCategory}
          </span>
          <span className="min-w-0 truncate text-muted-foreground" title={recipe.strArea}>
            {recipe.strArea}
          </span>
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
