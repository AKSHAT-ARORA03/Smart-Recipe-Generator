import { ObjectId } from 'mongodb';

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  substitutes?: string[];
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export interface Rating {
  userId: ObjectId;
  rating: number; // 1-5
  comment?: string;
  createdAt: Date;
}

export interface Recipe {
  _id: ObjectId;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  cookingTime: number; // minutes
  prepTime: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  cuisine: string;
  dietaryTags: string[];
  nutrition: NutritionInfo;
  images: string[];
  ratings: Rating[];
  averageRating: number;
  createdBy: ObjectId | string | null; // Support Clerk user IDs (strings) and MongoDB ObjectIds
  isAIGenerated: boolean;
  sourceIngredients: string[]; // Original detected ingredients
  createdAt: Date;
  updatedAt: Date;
}

export interface DetectedIngredient {
  name: string;
  confidence: number;
  isSelected: boolean;
}

export interface RecipeSession {
  _id: ObjectId;
  userId?: ObjectId | string | null; // Support Clerk user IDs (strings) and MongoDB ObjectIds
  detectedIngredients: DetectedIngredient[];
  selectedIngredients: string[];
  dietaryPreferences: string[];
  generatedRecipes: ObjectId[];
  imageUrl?: string;
  sessionId: string;
  createdAt: Date;
}

export interface RecipeFilters {
  cuisine?: string;
  difficulty?: string;
  maxCookingTime?: number;
  dietaryTags?: string[];
  ingredients?: string[];
  search?: string;
}

export interface RecipePreferences {
  dietaryRestrictions: string[];
  cuisine?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  maxCookingTime?: number;
  servings?: number;
}