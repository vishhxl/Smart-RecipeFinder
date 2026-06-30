const express = require("express")
const Recipe = require("../models/Recipe")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all recipes
router.get("/", async (req, res) => {
  try {
    const { limit, page = 1 } = req.query
    const skip = (page - 1) * (limit || 0)

    let query = Recipe.find().populate("author", "name")

    if (limit) {
      query = query.limit(Number.parseInt(limit))
    }

    if (skip > 0) {
      query = query.skip(skip)
    }

    const recipes = await query.sort({ createdAt: -1 })
    const total = await Recipe.countDocuments()

    res.json({
      recipes,
      total,
      page: Number.parseInt(page),
      totalPages: limit ? Math.ceil(total / limit) : 1,
    })
  } catch (error) {
    console.error("Error fetching recipes:", error)
    res.status(500).json({ message: "Internal server error" })
  }
})

// Search recipes
router.get("/search", async (req, res) => {
  try {
    const { q } = req.query

    if (!q) {
      return res.json({ recipes: [], total: 0 })
    }

    const searchRegex = new RegExp(q, "i")

    const recipes = await Recipe.find({
      $or: [{ title: searchRegex }, { description: searchRegex }, { ingredients: { $in: [searchRegex] } }],
    })
      .populate("author", "name")
      .sort({ createdAt: -1 })

    res.json({
      recipes,
      total: recipes.length,
    })
  } catch (error) {
    console.error("Error searching recipes:", error)
    res.status(500).json({ message: "Internal server error" })
  }
})

// Get single recipe
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("author", "name")

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" })
    }

    res.json(recipe)
  } catch (error) {
    console.error("Error fetching recipe:", error)
    res.status(500).json({ message: "Internal server error" })
  }
})

// Create recipe (protected)
router.post("/", auth, async (req, res) => {
  try {
    const recipeData = {
      ...req.body,
      author: req.user._id,
      authorName: req.user.name,
    }

    const recipe = new Recipe(recipeData)
    await recipe.save()

    const populatedRecipe = await Recipe.findById(recipe._id).populate("author", "name")

    res.status(201).json({
      message: "Recipe created successfully",
      recipe: populatedRecipe,
    })
  } catch (error) {
    console.error("Error creating recipe:", error)
    res.status(500).json({ message: "Internal server error" })
  }
})

// Rate recipe (protected)
router.post("/:id/rate", auth, async (req, res) => {
  try {
    const { rating } = req.body
    const recipe = await Recipe.findById(req.params.id)

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" })
    }

    // Check if user already rated this recipe
    const existingRatingIndex = recipe.ratings.findIndex((r) => r.user.toString() === req.user._id.toString())

    if (existingRatingIndex > -1) {
      // Update existing rating
      recipe.ratings[existingRatingIndex].rating = rating
    } else {
      // Add new rating
      recipe.ratings.push({
        user: req.user._id,
        rating,
      })
    }

    // Calculate new average rating
    recipe.rating = recipe.calculateAverageRating()
    await recipe.save()

    res.json({
      message: "Rating submitted successfully",
      rating: recipe.rating,
    })
  } catch (error) {
    console.error("Error rating recipe:", error)
    res.status(500).json({ message: "Internal server error" })
  }
})

module.exports = router
