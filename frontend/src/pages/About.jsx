"use client"

import { motion } from "framer-motion"

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/20 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-6">🍕</div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">About Smart Recipe Finder</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Your ultimate destination for discovering, sharing, and creating amazing recipes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              At Smart Recipe Finder, we believe that cooking brings people together. Our mission is to create a vibrant
              community where food lovers can discover new recipes, share their culinary creations, and connect with
              fellow cooking enthusiasts from around the world.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              icon: "👥",
              title: "Community Driven",
              description: "Built by food lovers, for food lovers. Every recipe is shared by our amazing community.",
            },
            {
              icon: "⭐",
              title: "Quality Recipes",
              description: "All recipes are rated and reviewed by our community to ensure you get the best results.",
            },
            {
              icon: "❤️",
              title: "Made with Love",
              description: "Every feature is crafted with care to make your cooking journey enjoyable and rewarding.",
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.2 }}
              className="text-center bg-white dark:bg-gray-800 rounded-lg shadow-md p-8"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Smart Recipe Finder was born from a simple idea: cooking should be accessible, enjoyable, and social. We
              noticed that while there were many recipe websites, few truly captured the community aspect of cooking and
              sharing meals.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Today, we're proud to be a platform where home cooks, professional chefs, and food enthusiasts come
              together to share their passion for great food. Whether you're looking for a quick weeknight dinner or
              planning an elaborate feast, we're here to help you find the perfect recipe.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
