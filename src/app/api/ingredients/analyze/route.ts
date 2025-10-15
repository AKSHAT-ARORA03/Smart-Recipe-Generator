import { NextRequest, NextResponse } from 'next/server';
import { getGeminiService } from '@/lib/gemini';
import { getDatabase } from '@/lib/db';
import { validateImageSize, validateImageType } from '@/lib/validations';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;

    if (!image) {
      return NextResponse.json(
        { success: false, error: 'No image provided' },
        { status: 400 }
      );
    }

    // Validate image
    const imageBuffer = Buffer.from(await image.arrayBuffer());
    
    if (!validateImageSize(imageBuffer)) {
      return NextResponse.json(
        { success: false, error: 'Image size must be less than 10MB' },
        { status: 400 }
      );
    }

    if (!validateImageType(image.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid image format. Supported: JPEG, PNG, WebP' },
        { status: 400 }
      );
    }

    // Analyze ingredients using Gemini
    const geminiService = getGeminiService();
    const detectedIngredients = await geminiService.analyzeIngredientsFromImage(imageBuffer);

    // Create session for tracking - ensure database is connected
    const sessionId = uuidv4();
    try {
      const db = await getDatabase();
      await db.createRecipeSession({
        sessionId,
        detectedIngredients,
        selectedIngredients: detectedIngredients.map(ing => ing.name),
        dietaryPreferences: [],
        generatedRecipes: [],
      });
    } catch (dbError) {
      console.error('Database session creation failed:', dbError);
      // Continue without session tracking if database fails
    }

    return NextResponse.json({
      success: true,
      data: {
        ingredients: detectedIngredients,
        sessionId,
        confidence: detectedIngredients.reduce((sum, ing) => sum + ing.confidence, 0) / detectedIngredients.length,
      },
    });

  } catch (error) {
    console.error('Ingredient analysis error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to analyze ingredients' 
      },
      { status: 500 }
    );
  }
}