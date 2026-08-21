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

interface RecipeCardProps {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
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
          <Button variant="ghost" size="icon">
            <Heart />
            <span className="sr-only">Add to favourites</span>
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  )
}

export { RecipeCard }
