"use client"

import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const RecipeCard = ({ recipe, index = 0 }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-lg ${i < rating ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="recipe-card"
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden h-full">
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white line-clamp-2">{recipe.title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{recipe.description}</p>

          <div className="flex items-center justify-between mb-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-4">
              <span>⏱️ {recipe.cookingTime}m</span>
              <span>👥 {recipe.servings}</span>
            </div>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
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

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              {renderStars(recipe.rating)}
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">({recipe.rating}/5)</span>
            </div>
            <Link to={`/recipes/${recipe._id}`} className="btn-primary text-sm">
              View Recipe
            </Link>
          </div>

          <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            by {recipe.authorName || recipe.author?.name || "Anonymous"}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default RecipeCard
