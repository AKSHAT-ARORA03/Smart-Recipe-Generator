'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { Recipe } from '@/types/recipe';
import Link from 'next/link';

interface RecipeCardProps {
  recipe: Recipe;
  onFavorite: (recipeId: string) => void;
  onRate: (recipeId: string, rating: number) => void;
  showNutrition?: boolean;
}

export function RecipeCard({ recipe, onFavorite, onRate, showNutrition = false }: RecipeCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    onFavorite(recipe._id.toString());
  };

  const handleRate = (rating: number) => {
    setUserRating(rating);
    onRate(recipe._id.toString(), rating);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-semibold line-clamp-2">
              {recipe.title}
            </CardTitle>
            <div className="flex items-center space-x-2 mt-2">
              <Badge className={getDifficultyColor(recipe.difficulty)}>
                {recipe.difficulty}
              </Badge>
              <Badge variant="outline">
                {recipe.cuisine}
              </Badge>
              {recipe.isAIGenerated && (
                <Badge variant="secondary" className="text-xs">
                  AI Generated
                </Badge>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFavorite}
            className={isFavorited ? 'text-red-500' : 'text-gray-400'}
          >
            <Icons.heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Description */}
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {showFullDescription || recipe.description.length <= 100
              ? recipe.description
              : `${recipe.description.substring(0, 100)}...`}
          </p>
          {recipe.description.length > 100 && (
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-xs text-orange-600 hover:text-orange-700 mt-1"
            >
              {showFullDescription ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Recipe Info */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <Icons.clock className="h-4 w-4 mx-auto text-gray-400" />
            <p className="text-xs text-gray-500">Total Time</p>
            <p className="text-sm font-medium">
              {recipe.prepTime + recipe.cookingTime} min
            </p>
          </div>
          <div className="space-y-1">
            <Icons.users className="h-4 w-4 mx-auto text-gray-400" />
            <p className="text-xs text-gray-500">Servings</p>
            <p className="text-sm font-medium">{recipe.servings}</p>
          </div>
          <div className="space-y-1">
            <Icons.star className="h-4 w-4 mx-auto text-gray-400" />
            <p className="text-xs text-gray-500">Rating</p>
            <p className="text-sm font-medium">
              {recipe.averageRating > 0 ? recipe.averageRating.toFixed(1) : 'N/A'}
            </p>
          </div>
        </div>

        {/* Ingredients Preview */}
        <div>
          <h4 className="text-sm font-medium mb-2">Ingredients ({recipe.ingredients.length})</h4>
          <div className="flex flex-wrap gap-1">
            {recipe.ingredients.slice(0, 6).map((ingredient, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded-full"
              >
                {ingredient.name}
              </span>
            ))}
            {recipe.ingredients.length > 6 && (
              <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded-full">
                +{recipe.ingredients.length - 6} more
              </span>
            )}
          </div>
        </div>

        {/* Dietary Tags */}
        {recipe.dietaryTags.length > 0 && (
          <div>
            <div className="flex flex-wrap gap-1">
              {recipe.dietaryTags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Nutrition Info */}
        {showNutrition && recipe.nutrition && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
            <h4 className="text-sm font-medium mb-2">Nutrition (per serving)</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>Calories: {recipe.nutrition.calories}</div>
              <div>Protein: {recipe.nutrition.protein}g</div>
              <div>Carbs: {recipe.nutrition.carbs}g</div>
              <div>Fat: {recipe.nutrition.fat}g</div>
            </div>
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-500">Rate this recipe:</span>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRate(star)}
                  className={`text-sm transition-colors ${
                    star <= userRating
                      ? 'text-yellow-400'
                      : 'text-gray-300 hover:text-yellow-300'
                  }`}
                >
                  <Icons.star className={`h-4 w-4 ${star <= userRating ? 'fill-current' : ''}`} />
                </button>
              ))}
            </div>
          </div>
          <Link href={`/recipe/${recipe._id}`}>
            <Button size="sm" variant="outline">
              View Recipe
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}