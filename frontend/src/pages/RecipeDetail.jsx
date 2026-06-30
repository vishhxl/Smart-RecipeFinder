"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"
import { useAuth } from "../contexts/AuthContext"

const RecipeDetail = () => {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userRating, setUserRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const { user } = useAuth()

  useEffect(() => {
    fetchRecipe()
  }, [id])

  const fetchRecipe = async () => {
    try {
      const response = await axios.get(`/api/recipes/${id}`)
      setRecipe(response.data)
    } catch (error) {
      console.error("Error fetching recipe:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRating = async (rating) => {
    if (!user) return

    try {
      await axios.post(`/api/recipes/${id}/rate`, { rating })
      setUserRating(rating)
      // Refresh recipe to get updated rating
      fetchRecipe()
    } catch (error) {
      console.error("Error rating recipe:", error)
    }
  }

  const renderStars = (rating, interactive = false) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-2xl cursor-pointer transition-colors ${
          i < (interactive ? hoveredRating || userRating : rating) ? "text-yellow-400" : "text-gray-300"
        }`}
        onClick={interactive ? () => handleRating(i + 1) : undefined}
        onMouseEnter={interactive ? () => setHoveredRating(i + 1) : undefined}
        onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
      >
        ★
      </span>
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Loading recipe...</p>
        </div>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Recipe Not Found</h1>
          <Link to="/recipes" className="btn-primary">
            ← Back to Recipes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Link to="/recipes" className="inline-flex items-center text-primary-600 hover:text-primary-500 mb-6">
            ← Back to Recipes
          </Link>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{recipe.title}</h1>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">{recipe.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <span>⏱️ {recipe.cookingTime} minutes</span>
                    <span>👥 {recipe.servings} servings</span>
                    <span>👨‍🍳 by {recipe.authorName || recipe.author?.name}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    recipe.difficulty === "Easy"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : recipe.difficulty === "Medium"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                  }`}
                >
                  {recipe.difficulty}
                </span>
              </div>

              {/* Rating Section */}
              <div className="flex items-center justify-between mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Current Rating</h3>
                  <div className="flex items-center space-x-2">
                    {renderStars(recipe.rating)}
                    <span className="text-sm text-gray-500 dark:text-gray-400">({recipe.rating}/5)</span>
                  </div>
                </div>
                {user && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Rate this Recipe</h3>
                    <div className="flex items-center space-x-1">{renderStars(userRating, true)}</div>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 pt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Ingredients */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Ingredients</h3>
                    <ul className="space-y-2">
                      {recipe.ingredients.map((ingredient, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                          <span className="text-gray-700 dark:text-gray-300">{ingredient}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Instructions */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Instructions</h3>
                    <ol className="space-y-4">
                      {recipe.instructions.map((instruction, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex space-x-4"
                        >
                          <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                            {index + 1}
                          </div>
                          <p className="flex-1 pt-1 text-gray-700 dark:text-gray-300">{instruction}</p>
                        </motion.li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RecipeDetail
