'use client';

import { useState } from 'react';
import { Recipe } from '@/types/recipe';
import { RecipeCard } from './recipe-card';

interface RecipeResultsProps {
  recipes: Recipe[];
}

export function RecipeResults({ recipes }: RecipeResultsProps) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No recipes found. Try adjusting your preferences.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recipes.map((recipe, index) => (
          <RecipeCard
            key={`${recipe._id}-${index}`}
            recipe={recipe}
            onFavorite={(recipeId) => {
              // TODO: Implement favorite functionality
              console.log('Favorite recipe:', recipeId);
            }}
            onRate={(recipeId, rating) => {
              // TODO: Implement rating functionality
              console.log('Rate recipe:', recipeId, rating);
            }}
            showNutrition={true}
          />
        ))}
      </div>
    </div>
  );
}