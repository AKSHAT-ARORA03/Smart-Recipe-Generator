import { NextRequest, NextResponse } from 'next/server';
import { getGeminiService } from '@/lib/gemini';
import { getDatabase } from '@/lib/db';
import { generateRecipesSchema } from '@/lib/validations';
import { auth } from '@clerk/nextjs/server';
import { ObjectId } from 'mongodb';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validationResult = generateRecipesSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid request data',
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const { ingredients, preferences, sessionId } = validationResult.data;

    if (ingredients.length === 0) {
      return NextResponse.json(
        { success: false, error: 'At least one ingredient is required' },
        { status: 400 }
      );
    }

    // Get user session for personalization
    const { userId } = await auth();
    // Note: userId will be null if user is not authenticated, which is fine for recipe generation

    // Generate recipes using Gemini
    const geminiService = getGeminiService();
    const generatedRecipes = await geminiService.generateRecipes(ingredients, preferences || {
      dietaryRestrictions: [],
      servings: 4,
    });

    if (generatedRecipes.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No recipes could be generated with the given ingredients and preferences' },
        { status: 404 }
      );
    }

    // Save recipes to database
    const db = await getDatabase();
    const savedRecipeIds: ObjectId[] = [];

    for (const recipe of generatedRecipes) {
      try {
        const recipeId = await db.createRecipe({
          ...recipe,
          createdBy: userId || null, // Use Clerk userId as string, or null if not authenticated
          ratings: [],
          averageRating: 0,
          images: [],
        });
        savedRecipeIds.push(recipeId);
      } catch (error) {
        console.error('Failed to save recipe:', error);
        // Continue with other recipes even if one fails
      }
    }

    // Update session with generated recipes
    if (sessionId) {
      try {
        await db.updateRecipeSession(sessionId, {
          generatedRecipes: savedRecipeIds,
          selectedIngredients: ingredients,
          dietaryPreferences: preferences?.dietaryRestrictions || [],
        });
      } catch (error) {
        console.error('Failed to update session:', error);
        // Non-critical, don't fail the request
      }
    }

    // Add the ObjectId to recipes for response
    const recipesWithIds = generatedRecipes.map((recipe, index) => ({
      ...recipe,
      _id: savedRecipeIds[index] || new ObjectId(),
    }));

    return NextResponse.json({
      success: true,
      data: {
        recipes: recipesWithIds,
        sessionId,
        totalGenerated: generatedRecipes.length,
      },
    });

  } catch (error) {
    console.error('Recipe generation error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to generate recipes' 
      },
      { status: 500 }
    );
  }
}