'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/ui/icons';
import { Recipe } from '@/types/recipe';
import { RecipeCard } from './recipe-card';

export function RecentRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRecentRecipes();
  }, []);

  const fetchRecentRecipes = async () => {
    try {
      const response = await fetch('/api/recipes?limit=4&sort=recent');
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setRecipes(data.data.recipes || []);
        }
      }
    } catch (error) {
      console.error('Failed to fetch recent recipes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Recipes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Icons.spinner className="h-6 w-6 animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (recipes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Recipes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Icons.utensils className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No recipes yet! Start by uploading an image of your ingredients.
            </p>
            <Button variant="outline" onClick={fetchRecentRecipes}>
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Recipes</CardTitle>
        <Button variant="outline" size="sm" onClick={fetchRecentRecipes}>
          <Icons.search className="h-4 w-4 mr-2" />
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe._id.toString()}
              recipe={recipe}
              onFavorite={(recipeId: string) => {
                // TODO: Implement favorite functionality
                console.log('Favorite recipe:', recipeId);
              }}
              onRate={(recipeId: string, rating: number) => {
                // TODO: Implement rating functionality
                console.log('Rate recipe:', recipeId, rating);
              }}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}