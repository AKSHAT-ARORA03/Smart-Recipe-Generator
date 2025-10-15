export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface IngredientAnalysisResponse {
  ingredients: DetectedIngredient[];
  sessionId: string;
  confidence: number;
}

export interface RecipeGenerationResponse {
  recipes: Recipe[];
  sessionId: string;
  totalGenerated: number;
}

export interface NutritionAnalysisResponse {
  nutrition: NutritionInfo;
  breakdown: {
    ingredient: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  }[];
}

import { DetectedIngredient, Recipe, NutritionInfo } from './recipe';