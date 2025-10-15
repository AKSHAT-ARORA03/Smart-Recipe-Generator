import { z } from 'zod';

// User validation schemas
export const userPreferencesSchema = z.object({
  dietaryPreferences: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
});

export const userSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  image: z.string().url().optional(),
  dietaryPreferences: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
  favoriteRecipes: z.array(z.string()).default([]),
});

// Recipe validation schemas
export const ingredientSchema = z.object({
  name: z.string().min(1, 'Ingredient name is required'),
  amount: z.number().positive('Amount must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  substitutes: z.array(z.string()).optional(),
});

export const nutritionSchema = z.object({
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fat: z.number().min(0),
  fiber: z.number().min(0),
  sodium: z.number().min(0),
});

export const ratingSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().max(500).optional(),
});

export const recipeSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title too long'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description too long'),
  ingredients: z.array(ingredientSchema).min(1, 'At least one ingredient is required'),
  instructions: z.array(z.string().min(10, 'Each instruction must be at least 10 characters')).min(1, 'At least one instruction is required'),
  cookingTime: z.number().positive('Cooking time must be positive').max(1440, 'Cooking time cannot exceed 24 hours'),
  prepTime: z.number().positive('Prep time must be positive').max(1440, 'Prep time cannot exceed 24 hours'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  servings: z.number().positive('Servings must be positive').max(20, 'Too many servings'),
  cuisine: z.string().min(1, 'Cuisine is required'),
  dietaryTags: z.array(z.string()).default([]),
  nutrition: nutritionSchema.optional(),
});

// Recipe generation schemas
export const detectedIngredientSchema = z.object({
  name: z.string().min(1),
  confidence: z.number().min(0).max(1),
  isSelected: z.boolean(),
});

export const recipePreferencesSchema = z.object({
  dietaryRestrictions: z.array(z.string()).default([]),
  cuisine: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  maxCookingTime: z.number().positive().optional(),
  servings: z.number().positive().max(20).optional(),
});

export const recipeFiltersSchema = z.object({
  cuisine: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  maxCookingTime: z.number().positive().optional(),
  dietaryTags: z.array(z.string()).optional(),
  ingredients: z.array(z.string()).optional(),
  search: z.string().optional(),
  page: z.number().positive().default(1),
  limit: z.number().positive().max(50).default(10),
});

// API request schemas
export const imageUploadSchema = z.object({
  image: z.string().min(1, 'Image data is required'),
  mimeType: z.string().regex(/^image\/(jpeg|jpg|png|webp)$/, 'Invalid image format'),
});

export const generateRecipesSchema = z.object({
  ingredients: z.array(z.string().min(1)).min(1, 'At least one ingredient is required'),
  preferences: recipePreferencesSchema.optional(),
  sessionId: z.string().optional(),
});

export const nutritionAnalysisSchema = z.object({
  recipeId: z.string().min(1, 'Recipe ID is required'),
});

// Validation helper functions
export function validateObjectId(id: string): boolean {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

export function sanitizeSearchQuery(query: string): string {
  return query
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters except spaces and hyphens
    .substring(0, 100); // Limit length
}

export function validateImageSize(buffer: Buffer, maxSizeMB = 10): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return buffer.length <= maxSizeBytes;
}

export function validateImageType(mimeType: string): boolean {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  return allowedTypes.includes(mimeType.toLowerCase());
}

// Common dietary restriction options
export const DIETARY_RESTRICTIONS = [
  'vegetarian',
  'vegan',
  'gluten-free',
  'dairy-free',
  'nut-free',
  'egg-free',
  'soy-free',
  'keto',
  'paleo',
  'low-carb',
  'low-sodium',
  'diabetic-friendly',
] as const;

// Common cuisine types
export const CUISINE_TYPES = [
  'italian',
  'chinese',
  'mexican',
  'indian',
  'japanese',
  'thai',
  'french',
  'mediterranean',
  'american',
  'korean',
  'vietnamese',
  'greek',
  'spanish',
  'middle-eastern',
  'moroccan',
  'brazilian',
] as const;

// Common allergens
export const COMMON_ALLERGENS = [
  'milk',
  'eggs',
  'fish',
  'shellfish',
  'tree nuts',
  'peanuts',
  'wheat',
  'soybeans',
  'sesame',
] as const;