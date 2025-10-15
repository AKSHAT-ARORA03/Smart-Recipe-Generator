'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardNav } from '@/components/navigation/dashboard-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { Recipe } from '@/types/recipe';
import Image from 'next/image';

export default function RecipeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchRecipe(params.id as string);
    }
  }, [params.id]);

  const fetchRecipe = async (id: string) => {
    try {
      const response = await fetch(`/api/recipes/${id}`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setRecipe(data.data.recipe);
        } else {
          router.push('/dashboard');
        }
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Error fetching recipe:', error);
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const getRecipeImage = (recipeName: string, cuisine: string) => {
    // Generate deterministic food images based on recipe characteristics
    const imageMap = {
      // Italian dishes
      'pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&h=600&fit=crop',
      'pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop',
      'risotto': 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop',
      'lasagna': 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=600&fit=crop',
      
      // Asian dishes
      'stir fry': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop',
      'fried rice': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop',
      'curry': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop',
      'noodles': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop',
      'ramen': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop',
      
      // Mexican dishes
      'tacos': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
      'quesadilla': 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&h=600&fit=crop',
      'burrito': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop',
      
      // American dishes
      'burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
      'sandwich': 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=800&h=600&fit=crop',
      'salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
      'soup': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop',
      
      // Desserts & Baked goods
      'cake': 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&h=600&fit=crop',
      'pie': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
      'cookie': 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&h=600&fit=crop',
      'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop',
      'muffin': 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&h=600&fit=crop',
      'pancake': 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=800&h=600&fit=crop',
      'blueberry': 'https://images.unsplash.com/photo-1506459225024-1428097a7e18?w=800&h=600&fit=crop',
      'crumble': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop',
      'bars': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop',
      'sweet': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop',
      'dessert': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop',
      
      // Meat dishes
      'chicken': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&h=600&fit=crop',
      'beef': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop',
      'pork': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop',
      'fish': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=600&fit=crop',
      'salmon': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop',
      
      // Breakfast items
      'eggs': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop',
      'toast': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop',
      'omelette': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=600&fit=crop',
      'cereal': 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&h=600&fit=crop',
      
      // Vegetables & sides
      'vegetables': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop',
      'rice': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&h=600&fit=crop',
      'potato': 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&h=600&fit=crop',
    };

    // Default fallback image - a beautiful general food image
    const defaultImage = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop';
    
    // Find matching image based on recipe name keywords
    const name = recipeName.toLowerCase();
    for (const [keyword, imageUrl] of Object.entries(imageMap)) {
      if (name.includes(keyword)) {
        console.log(`Image matched for "${keyword}":`, imageUrl);
        return imageUrl;
      }
    }
    
    console.log('No keyword match found, checking cuisine:', cuisine.toLowerCase());
    
    // Fallback based on cuisine
    const cuisineImages = {
      'italian': 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&h=600&fit=crop',
      'mexican': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
      'asian': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop',
      'indian': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop',
      'american': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
      'french': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&h=600&fit=crop',
    };
    
    const finalImage = cuisineImages[cuisine.toLowerCase() as keyof typeof cuisineImages] || defaultImage;
    console.log('Final selected image:', finalImage);
    return finalImage;
  };

  const handleRate = (rating: number) => {
    setUserRating(rating);
    // TODO: Save rating to API
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    // TODO: Save favorite to API
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardNav />
        <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardNav />
        <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Recipe Not Found
            </h1>
            <Button onClick={() => router.push('/dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const recipeImage = getRecipeImage(recipe.title, recipe.cuisine);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => router.back()}>
              <Icons.arrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" onClick={toggleFavorite}>
                <Icons.heart className={`h-5 w-5 ${isFavorited ? 'fill-current text-red-500' : 'text-gray-400'}`} />
              </Button>
            </div>
          </div>

          {/* Recipe Header */}
          <Card>
            <CardContent className="p-0">
              <div className="relative h-64 md:h-80">
                <Image
                  src={recipeImage}
                  alt={recipe.title}
                  fill
                  className="object-cover rounded-t-lg"
                  priority
                  unoptimized
                  onError={(e) => {
                    console.error('Image failed to load:', recipeImage);
                    // Fallback to a reliable default image
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop';
                  }}
                  onLoad={() => {
                    console.log('Image loaded successfully:', recipeImage);
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-t-lg" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h1 className="text-2xl md:text-3xl font-bold mb-2">{recipe.title}</h1>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-white/20 text-white border-white/30">
                      {recipe.difficulty}
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      {recipe.cuisine}
                    </Badge>
                    {recipe.isAIGenerated && (
                      <Badge className="bg-orange-500/80 text-white">
                        AI Generated
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
                  {recipe.description}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <Icons.clock className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-sm text-gray-500">Prep Time</p>
                    <p className="font-semibold">{recipe.prepTime} min</p>
                  </div>
                  <div className="text-center">
                    <Icons.utensils className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-sm text-gray-500">Cook Time</p>
                    <p className="font-semibold">{recipe.cookingTime} min</p>
                  </div>
                  <div className="text-center">
                    <Icons.users className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-sm text-gray-500">Servings</p>
                    <p className="font-semibold">{recipe.servings}</p>
                  </div>
                  <div className="text-center">
                    <Icons.star className="h-6 w-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-sm text-gray-500">Rating</p>
                    <p className="font-semibold">
                      {recipe.averageRating > 0 ? recipe.averageRating.toFixed(1) : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dietary Tags */}
          {recipe.dietaryTags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Dietary Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recipe.dietaryTags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ingredients & Instructions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ingredients */}
            <Card>
              <CardHeader>
                <CardTitle>Ingredients</CardTitle>
                <CardDescription>
                  Everything you need for {recipe.servings} servings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" />
                      <div className="flex-1">
                        <span className="font-medium">
                          {ingredient.amount} {ingredient.unit}
                        </span>
                        <span className="ml-2">{ingredient.name}</span>
                        {ingredient.substitutes && ingredient.substitutes.length > 0 && (
                          <div className="text-sm text-gray-500 mt-1">
                            Substitutes: {ingredient.substitutes.join(', ')}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Nutrition */}
            <Card>
              <CardHeader>
                <CardTitle>Nutrition Facts</CardTitle>
                <CardDescription>Per serving</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="font-medium">Calories</span>
                    <span className="text-lg font-bold text-orange-500">
                      {recipe.nutrition.calories}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Protein</p>
                      <p className="font-semibold">{recipe.nutrition.protein}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Carbs</p>
                      <p className="font-semibold">{recipe.nutrition.carbs}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Fat</p>
                      <p className="font-semibold">{recipe.nutrition.fat}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Fiber</p>
                      <p className="font-semibold">{recipe.nutrition.fiber}g</p>
                    </div>
                  </div>
                  <div className="text-center pt-2 border-t">
                    <p className="text-sm text-gray-500">Sodium</p>
                    <p className="font-semibold">{recipe.nutrition.sodium}mg</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
              <CardDescription>
                Step-by-step cooking instructions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {instruction}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Rating Section */}
          <Card>
            <CardHeader>
              <CardTitle>Rate This Recipe</CardTitle>
              <CardDescription>Share your thoughts with other cooks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center space-x-2">
                <span className="text-lg">Your rating:</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => handleRate(star)}
                      className={`text-2xl transition-colors ${
                        star <= userRating
                          ? 'text-yellow-400'
                          : 'text-gray-300 hover:text-yellow-300'
                      }`}
                    >
                      <Icons.star className={`h-8 w-8 ${star <= userRating ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
                <span className="text-lg text-gray-600 dark:text-gray-400">
                  ({userRating}/5)
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}