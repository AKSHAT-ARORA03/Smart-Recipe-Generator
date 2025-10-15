'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Icons } from '@/components/ui/icons';
import { toast } from 'sonner';
import { DetectedIngredient, Recipe, RecipePreferences } from '@/types/recipe';
import { DIETARY_RESTRICTIONS, CUISINE_TYPES } from '@/lib/validations';
import { RecipeResults } from './recipe-results';

interface RecipeGenerationFormProps {
  selectedIngredients: DetectedIngredient[];
  sessionId: string | null;
}

export function RecipeGenerationForm({ selectedIngredients, sessionId }: RecipeGenerationFormProps) {
  const { isSignedIn } = useUser();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipes, setGeneratedRecipes] = useState<Recipe[]>([]);
  const [preferences, setPreferences] = useState<RecipePreferences>({
    dietaryRestrictions: [],
    cuisine: '',
    difficulty: undefined,
    maxCookingTime: undefined,
    servings: 4,
  });

  const handlePreferenceChange = (key: keyof RecipePreferences, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const generateRecipes = async () => {
    if (selectedIngredients.length === 0) {
      toast.error('Please select at least one ingredient');
      return;
    }

    setIsGenerating(true);
    
    try {
      const ingredients = selectedIngredients.map(ing => ing.name);
      
      const response = await fetch('/api/recipes/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ingredients,
          preferences,
          sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recipes');
      }

      const data = await response.json();
      
      if (data.success) {
        setGeneratedRecipes(data.data.recipes);
        toast.success(`Generated ${data.data.recipes.length} recipes!`);
      } else {
        throw new Error(data.error || 'Recipe generation failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate recipes';
      toast.error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  if (generatedRecipes.length > 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Generated Recipes</h3>
          <Button variant="outline" onClick={() => setGeneratedRecipes([])}>
            Generate New Recipes
          </Button>
        </div>
        <RecipeResults recipes={generatedRecipes} />
      </div>
    );
  }

  if (selectedIngredients.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Icons.chef className="h-5 w-5" />
          <span>Recipe Preferences</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Dietary Restrictions */}
          <div className="space-y-2">
            <Label>Dietary Restrictions</Label>
            <Select
              value={preferences.dietaryRestrictions[0] || ''}
              onValueChange={(value) => {
                if (value) {
                  const current = preferences.dietaryRestrictions;
                  const updated = current.includes(value)
                    ? current.filter(item => item !== value)
                    : [...current, value];
                  handlePreferenceChange('dietaryRestrictions', updated);
                }
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select dietary preferences" />
              </SelectTrigger>
              <SelectContent>
                {DIETARY_RESTRICTIONS.map((restriction) => (
                  <SelectItem key={restriction} value={restriction}>
                    {restriction.charAt(0).toUpperCase() + restriction.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {preferences.dietaryRestrictions.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {preferences.dietaryRestrictions.map((restriction) => (
                  <span
                    key={restriction}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200"
                  >
                    {restriction}
                    <button
                      onClick={() => {
                        const updated = preferences.dietaryRestrictions.filter(item => item !== restriction);
                        handlePreferenceChange('dietaryRestrictions', updated);
                      }}
                      className="ml-1 text-orange-600 hover:text-orange-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Cuisine */}
          <div className="space-y-2">
            <Label>Cuisine Type</Label>
            <Select
              value={preferences.cuisine || 'any'}
              onValueChange={(value) => handlePreferenceChange('cuisine', value === 'any' ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any cuisine" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any cuisine</SelectItem>
                {CUISINE_TYPES.map((cuisine) => (
                  <SelectItem key={cuisine} value={cuisine}>
                    {cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <Label>Difficulty Level</Label>
            <Select
              value={preferences.difficulty || 'any'}
              onValueChange={(value) => handlePreferenceChange('difficulty', value === 'any' ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any difficulty</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Max Cooking Time */}
          <div className="space-y-2">
            <Label>Max Cooking Time</Label>
            <Select
              value={preferences.maxCookingTime?.toString() || '0'}
              onValueChange={(value) => handlePreferenceChange('maxCookingTime', value === '0' ? undefined : parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Any time</SelectItem>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Servings: {preferences.servings}</Label>
          <input
            type="range"
            min="1"
            max="8"
            value={preferences.servings}
            onChange={(e) => handlePreferenceChange('servings', parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1 person</span>
            <span>8 people</span>
          </div>
        </div>

        <Button
          onClick={generateRecipes}
          disabled={isGenerating || selectedIngredients.length === 0}
          className="w-full"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              Generating Recipes...
            </>
          ) : (
            <>
              <Icons.chef className="mr-2 h-4 w-4" />
              Generate Recipes ({selectedIngredients.length} ingredients)
            </>
          )}
        </Button>

        {!isSignedIn && (
          <p className="text-sm text-center text-gray-500 dark:text-gray-400">
            💡 Sign in to save your generated recipes to your collection
          </p>
        )}
      </CardContent>
    </Card>
  );
}