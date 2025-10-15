import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { recipeFiltersSchema } from '@/lib/validations';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse and validate query parameters
    const filters = {
      cuisine: searchParams.get('cuisine') || undefined,
      difficulty: searchParams.get('difficulty') || undefined,
      maxCookingTime: searchParams.get('maxCookingTime') ? parseInt(searchParams.get('maxCookingTime')!) : undefined,
      dietaryTags: searchParams.get('dietaryTags')?.split(',') || undefined,
      ingredients: searchParams.get('ingredients')?.split(',') || undefined,
      search: searchParams.get('search') || undefined,
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '10'),
    };

    const validationResult = recipeFiltersSchema.safeParse(filters);
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid query parameters',
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const { page, limit, ...recipeFilters } = validationResult.data;

    // Fetch recipes from database
    const db = await getDatabase();
    const result = await db.getRecipes(recipeFilters, page, limit);

    return NextResponse.json({
      success: true,
      data: {
        recipes: result.recipes,
        pagination: {
          page,
          limit,
          total: result.total,
          hasMore: result.hasMore,
        },
      },
    });

  } catch (error) {
    console.error('Failed to fetch recipes:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch recipes' 
      },
      { status: 500 }
    );
  }
}