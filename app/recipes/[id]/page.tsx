"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Star, Clock, Users, ChefHat, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Recipe {
  _id: string
  title: string
  description: string
  ingredients: string[]
  instructions: string[]
  cookingTime: number
  servings: number
  difficulty: string
  rating: number
  author: string
  createdAt: string
}

export default function RecipeDetailPage() {
  const params = useParams()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [userRating, setUserRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    fetchRecipe()
  }, [params.id])

  const fetchRecipe = async () => {
    try {
      // Mock fetch - in production, this would be an API call
      const mockRecipes = [
        {
          _id: "1",
          title: "Classic Spaghetti Carbonara",
          description: "A traditional Italian pasta dish with eggs, cheese, and pancetta",
          ingredients: [
            "400g spaghetti",
            "200g pancetta",
            "4 large eggs",
            "100g Pecorino Romano cheese",
            "Black pepper",
            "Salt",
          ],
          instructions: [
            "Cook spaghetti in salted boiling water until al dente",
            "Fry pancetta until crispy",
            "Beat eggs with grated cheese and black pepper",
            "Combine hot pasta with pancetta",
            "Add egg mixture and toss quickly",
            "Serve immediately with extra cheese",
          ],
          cookingTime: 20,
          servings: 4,
          difficulty: "Medium",
          rating: 5,
          author: "Chef Mario",
          createdAt: "2024-01-15T10:00:00Z",
        },
        {
          _id: "2",
          title: "Chicken Tikka Masala",
          description: "Creamy and flavorful Indian curry with tender chicken pieces",
          ingredients: [
            "500g chicken breast",
            "200ml heavy cream",
            "400g canned tomatoes",
            "2 onions",
            "4 garlic cloves",
            "Ginger",
            "Garam masala",
            "Turmeric",
            "Cumin",
          ],
          instructions: [
            "Marinate chicken in yogurt and spices",
            "Grill chicken until cooked through",
            "Sauté onions, garlic, and ginger",
            "Add tomatoes and spices",
            "Simmer and add cream",
            "Add grilled chicken and simmer",
            "Serve with rice or naan",
          ],
          cookingTime: 45,
          servings: 4,
          difficulty: "Medium",
          rating: 4,
          author: "Chef Priya",
          createdAt: "2024-01-14T15:30:00Z",
        },
      ]

      const foundRecipe = mockRecipes.find((r) => r._id === params.id)
      setRecipe(foundRecipe || null)
    } catch (error) {
      console.error("Error fetching recipe:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRating = async (rating: number) => {
    setUserRating(rating)
    toast({
      title: "Rating Submitted",
      description: `You rated this recipe ${rating} stars!`,
    })
  }

  const renderStars = (rating: number, interactive = false) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 cursor-pointer transition-colors ${
          i < (interactive ? hoveredRating || userRating : rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
        onClick={interactive ? () => handleRating(i + 1) : undefined}
        onMouseEnter={interactive ? () => setHoveredRating(i + 1) : undefined}
        onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-lg">Loading recipe...</p>
        </div>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Recipe Not Found</h1>
          <Button asChild>
            <Link href="/recipes">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Recipes
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Button variant="ghost" className="mb-6" asChild>
            <Link href="/recipes">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Recipes
            </Link>
          </Button>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-3xl font-bold mb-2">{recipe.title}</CardTitle>
                  <CardDescription className="text-lg mb-4">{recipe.description}</CardDescription>
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {recipe.cookingTime} minutes
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {recipe.servings} servings
                    </div>
                    <div className="flex items-center">
                      <ChefHat className="h-4 w-4 mr-1" />
                      by {recipe.author}
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {recipe.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Rating Section */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Current Rating</h3>
                  <div className="flex items-center space-x-2">
                    {renderStars(recipe.rating)}
                    <span className="text-sm text-muted-foreground">({recipe.rating}/5)</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Rate this Recipe</h3>
                  <div className="flex items-center space-x-1">{renderStars(userRating, true)}</div>
                </div>
              </div>

              <Separator />

              {/* Ingredients */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Ingredients</h3>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{ingredient}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <Separator />

              {/* Instructions */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Instructions</h3>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex space-x-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>
                      <p className="flex-1 pt-1">{instruction}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
