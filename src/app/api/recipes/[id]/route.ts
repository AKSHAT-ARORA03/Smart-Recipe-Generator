import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { ObjectId } from 'mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid recipe ID format' },
        { status: 400 }
      );
    }

    // Get database connection
    const db = await getDatabase();
    
    // Fetch the recipe
    const recipe = await db.getRecipeById(new ObjectId(id));
    
    if (!recipe) {
      return NextResponse.json(
        { success: false, error: 'Recipe not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { recipe },
    });

  } catch (error) {
    console.error('Error fetching recipe:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch recipe' 
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updates = await request.json();

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid recipe ID format' },
        { status: 400 }
      );
    }

    // Get database connection
    const db = await getDatabase();
    
    // Update the recipe
    await db.updateRecipe(new ObjectId(id), updates);
    
    return NextResponse.json({
      success: true,
      message: 'Recipe updated successfully',
    });

  } catch (error) {
    console.error('Error updating recipe:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to update recipe' 
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid recipe ID format' },
        { status: 400 }
      );
    }

    // Get database connection
    const db = await getDatabase();
    
    // Delete the recipe
    await db.deleteRecipe(new ObjectId(id));
    
    return NextResponse.json({
      success: true,
      message: 'Recipe deleted successfully',
    });

  } catch (error) {
    console.error('Error deleting recipe:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to delete recipe' 
      },
      { status: 500 }
    );
  }
}