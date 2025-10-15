'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DetectedIngredient } from '@/types/recipe';
import { Icons } from '@/components/ui/icons';

interface IngredientsListProps {
  ingredients: DetectedIngredient[];
  onToggle: (index: number) => void;
}

export function IngredientsList({ ingredients, onToggle }: IngredientsListProps) {
  const selectedCount = ingredients.filter(ing => ing.isSelected).length;

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">
            Ingredients Found ({selectedCount}/{ingredients.length} selected)
          </h4>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // Toggle all ingredients
              const allSelected = ingredients.every(ing => ing.isSelected);
              ingredients.forEach((_, index) => {
                if (allSelected !== ingredients[index].isSelected) {
                  onToggle(index);
                }
              });
            }}
          >
            {ingredients.every(ing => ing.isSelected) ? 'Deselect All' : 'Select All'}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {ingredients.map((ingredient, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg border transition-colors cursor-pointer ${
                ingredient.isSelected
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'
                  : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750'
              }`}
              onClick={() => onToggle(index)}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                    ingredient.isSelected
                      ? 'bg-orange-500 border-orange-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {ingredient.isSelected && (
                    <Icons.star className="w-2.5 h-2.5 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {ingredient.name}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge
                      variant={ingredient.confidence > 0.8 ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {Math.round(ingredient.confidence * 100)}% confident
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedCount === 0 && (
          <div className="text-center py-4 text-gray-500 dark:text-gray-400">
            Select ingredients to generate recipes
          </div>
        )}
      </CardContent>
    </Card>
  );
}