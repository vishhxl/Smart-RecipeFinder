import { type NextRequest, NextResponse } from "next/server"

// Mock recipe database - In production, use MongoDB
const recipes = [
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
  {
    _id: "3",
    title: "Chocolate Chip Cookies",
    description: "Soft and chewy homemade chocolate chip cookies",
    ingredients: [
      "2¼ cups all-purpose flour",
      "1 cup butter",
      "¾ cup brown sugar",
      "¼ cup white sugar",
      "2 eggs",
      "2 tsp vanilla extract",
      "1 tsp baking soda",
      "1 tsp salt",
      "2 cups chocolate chips",
    ],
    instructions: [
      "Preheat oven to 375°F",
      "Cream butter and sugars",
      "Beat in eggs and vanilla",
      "Mix in flour, baking soda, and salt",
      "Stir in chocolate chips",
      "Drop spoonfuls on baking sheet",
      "Bake for 9-11 minutes",
    ],
    cookingTime: 25,
    servings: 24,
    difficulty: "Easy",
    rating: 5,
    author: "Baker Sarah",
    createdAt: "2024-01-13T09:15:00Z",
  },
  {
    _id: "4",
    title: "Caesar Salad",
    description: "Fresh romaine lettuce with classic Caesar dressing and croutons",
    ingredients: [
      "2 heads romaine lettuce",
      "½ cup Parmesan cheese",
      "2 cups croutons",
      "3 anchovy fillets",
      "2 garlic cloves",
      "1 egg yolk",
      "2 tbsp lemon juice",
      "¼ cup olive oil",
      "Worcestershire sauce",
    ],
    instructions: [
      "Wash and chop romaine lettuce",
      "Make dressing with anchovies, garlic, egg yolk",
      "Whisk in lemon juice and olive oil",
      "Toss lettuce with dressing",
      "Add Parmesan and croutons",
      "Serve immediately",
    ],
    cookingTime: 15,
    servings: 4,
    difficulty: "Easy",
    rating: 4,
    author: "Chef Alex",
    createdAt: "2024-01-12T12:00:00Z",
  },
  {
    _id: "5",
    title: "Beef Tacos",
    description: "Seasoned ground beef tacos with fresh toppings",
    ingredients: [
      "1 lb ground beef",
      "8 taco shells",
      "1 onion",
      "2 garlic cloves",
      "Taco seasoning",
      "Lettuce",
      "Tomatoes",
      "Cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Brown ground beef with onions and garlic",
      "Add taco seasoning and water",
      "Simmer until thickened",
      "Warm taco shells",
      "Fill shells with beef",
      "Top with lettuce, tomatoes, cheese",
      "Serve with sour cream and salsa",
    ],
    cookingTime: 20,
    servings: 4,
    difficulty: "Easy",
    rating: 4,
    author: "Chef Carlos",
    createdAt: "2024-01-11T18:45:00Z",
  },
  {
    _id: "6",
    title: "Mushroom Risotto",
    description: "Creamy Italian rice dish with mixed mushrooms",
    ingredients: [
      "1½ cups Arborio rice",
      "500g mixed mushrooms",
      "1 onion",
      "3 garlic cloves",
      "½ cup white wine",
      "6 cups warm chicken stock",
      "½ cup Parmesan cheese",
      "2 tbsp butter",
      "Olive oil",
      "Fresh herbs",
    ],
    instructions: [
      "Sauté mushrooms until golden",
      "Cook onion and garlic until soft",
      "Add rice and stir for 2 minutes",
      "Add wine and stir until absorbed",
      "Add stock gradually, stirring constantly",
      "Stir in mushrooms, butter, and cheese",
      "Garnish with fresh herbs",
    ],
    cookingTime: 35,
    servings: 4,
    difficulty: "Hard",
    rating: 5,
    author: "Chef Isabella",
    createdAt: "2024-01-10T14:20:00Z",
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit")

    let filteredRecipes = [...recipes]

    if (limit) {
      filteredRecipes = filteredRecipes.slice(0, Number.parseInt(limit))
    }

    return NextResponse.json({
      recipes: filteredRecipes,
      total: recipes.length,
    })
  } catch (error) {
    console.error("Error fetching recipes:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const recipeData = await request.json()

    const newRecipe = {
      _id: (recipes.length + 1).toString(),
      ...recipeData,
      rating: 0,
      createdAt: new Date().toISOString(),
    }

    recipes.push(newRecipe)

    return NextResponse.json({
      message: "Recipe created successfully",
      recipe: newRecipe,
    })
  } catch (error) {
    console.error("Error creating recipe:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
