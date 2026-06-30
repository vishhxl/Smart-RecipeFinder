"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import axios from "axios"

const AddRecipe = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: [""],
    instructions: [""],
    cookingTime: "",
    servings: "",
    difficulty: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const recipeData = {
        ...formData,
        cookingTime: Number.parseInt(formData.cookingTime),
        servings: Number.parseInt(formData.servings),
        ingredients: formData.ingredients.filter((ingredient) => ingredient.trim() !== ""),
        instructions: formData.instructions.filter((instruction) => instruction.trim() !== ""),
      }

      await axios.post("/api/recipes", recipeData)
      navigate("/recipes")
    } catch (error) {
      setError(error.response?.data?.message || "Failed to add recipe")
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleArrayChange = (index, value, field) => {
    const newArray = [...formData[field]]
    newArray[index] = value
    setFormData({
      ...formData,
      [field]: newArray,
    })
  }

  const addArrayItem = (field) => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ""],
    })
  }

  const removeArrayItem = (index, field) => {
    if (formData[field].length > 1) {
      const newArray = formData[field].filter((_, i) => i !== index)
      setFormData({
        ...formData,
        [field]: newArray,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">🍕</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Recipe</h1>
              <p className="text-gray-600 dark:text-gray-300">Share your delicious recipe with the community</p>
            </div>

            {error && <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Recipe Title
                  </label>
                  <input
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter recipe title"
                  />
                </div>
                <div>
                  <label
                    htmlFor="difficulty"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Difficulty
                  </label>
                  <select
                    id="difficulty"
                    name="difficulty"
                    required
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="input-field"
                  >
                    <option value="">Select difficulty</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Describe your recipe"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="cookingTime"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Cooking Time (minutes)
                  </label>
                  <input
                    id="cookingTime"
                    name="cookingTime"
                    type="number"
                    required
                    value={formData.cookingTime}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="30"
                  />
                </div>
                <div>
                  <label htmlFor="servings" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Servings
                  </label>
                  <input
                    id="servings"
                    name="servings"
                    type="number"
                    required
                    value={formData.servings}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="4"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ingredients</label>
                  <button type="button" onClick={() => addArrayItem("ingredients")} className="btn-secondary text-sm">
                    ➕ Add Ingredient
                  </button>
                </div>
                {formData.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      value={ingredient}
                      onChange={(e) => handleArrayChange(index, e.target.value, "ingredients")}
                      className="input-field"
                      placeholder={`Ingredient ${index + 1}`}
                      required
                    />
                    {formData.ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem(index, "ingredients")}
                        className="btn-secondary px-3"
                      >
                        ➖
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Instructions</label>
                  <button type="button" onClick={() => addArrayItem("instructions")} className="btn-secondary text-sm">
                    ➕ Add Step
                  </button>
                </div>
                {formData.instructions.map((instruction, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <textarea
                      value={instruction}
                      onChange={(e) => handleArrayChange(index, e.target.value, "instructions")}
                      className="input-field"
                      placeholder={`Step ${index + 1}`}
                      required
                      rows={2}
                    />
                    {formData.instructions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeArrayItem(index, "instructions")}
                        className="btn-secondary px-3"
                      >
                        ➖
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary text-lg py-3">
                {loading ? "Adding Recipe..." : "Add Recipe"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AddRecipe
