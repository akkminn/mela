import { Heart } from "lucide-react"
import { Link } from "react-router"

import type { Recipe } from "@/services/mealDbService"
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
    <Card className="gap-0 overflow-hidden py-0">
      <Link to={`/recipe/${recipe.idMeal}`}>
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="aspect-square w-full object-cover"
        />
      </Link>
      <CardHeader>
        <CardTitle>
          <Link to={`/recipe/${recipe.idMeal}`} className="hover:underline">
            {recipe.strMeal}
          </Link>
        </CardTitle>
        <CardDescription>
          {recipe.strCategory} · {recipe.strArea}
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleFavourite}
            aria-pressed={isFavourite}
          >
            <Heart className={cn(isFavourite && "fill-current text-destructive")} />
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
