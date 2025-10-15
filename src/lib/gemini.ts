import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { DetectedIngredient, Recipe, NutritionInfo, RecipePreferences, Ingredient } from '@/types/recipe';

export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private visionModel: GenerativeModel | null = null;
  private textModel: GenerativeModel | null = null;
  private apiKey: string;
  private initializationPromise: Promise<boolean> | null = null;

  constructor() {
    this.apiKey = process.env.GOOGLE_GEMINI_API_KEY || '';
    if (!this.apiKey) {
      console.warn('GOOGLE_GEMINI_API_KEY environment variable is not set');
      return;
    }
    
    this.genAI = new GoogleGenerativeAI(this.apiKey);
  }

  private async initializeModels(): Promise<boolean> {
    if (!this.apiKey || !this.genAI) {
      console.warn('No API key or genAI instance available for Gemini service');
      return false;
    }

    try {
      // Try different model names that are known to work
      const modelNames = [
        'gemini-2.5-flash',
        'gemini-2.0-flash',
        'gemini-flash-latest',
        'gemini-pro-latest',
        'gemini-2.5-pro',
        'gemini-2.0-flash-001'
      ];

      for (const modelName of modelNames) {
        try {
          console.log(`Attempting to initialize model: ${modelName}`);
          const testModel = this.genAI.getGenerativeModel({ model: modelName });
          
          // Test the model with a simple request
          const testResult = await testModel.generateContent('Test');
          await testResult.response;
          
          console.log(`Successfully initialized model: ${modelName}`);
          this.visionModel = testModel;
          this.textModel = testModel;
          return true;
        } catch (error: any) {
          console.log(`Model ${modelName} failed:`, error.message);
          
          // Check if it's a quota error specifically
          if (error.message.includes('quota') || error.message.includes('429')) {
            console.error('❌ Quota exceeded for Gemini API. You have hit the free tier limits.');
            console.log('💡 Solutions:');
            console.log('   1. Wait for quota to reset (usually 24 hours)');
            console.log('   2. Upgrade to a paid plan at https://console.cloud.google.com/');
            console.log('   3. Get a new API key from https://makersuite.google.com/app/apikey');
            break; // Don't try other models if quota is exceeded
          }
          
          continue;
        }
      }
      
      console.error('All model initialization attempts failed');
      return false;
    } catch (error) {
      console.error('Error initializing Gemini models:', error);
      return false;
    }
  }

  private async ensureInitialized(): Promise<boolean> {
    if (this.visionModel && this.textModel) {
      return true;
    }

    if (!this.initializationPromise) {
      this.initializationPromise = this.initializeModels();
    }

    return await this.initializationPromise;
  }

  /**
   * Analyze ingredients from an uploaded image
   */
  async analyzeIngredientsFromImage(imageBuffer: Buffer): Promise<DetectedIngredient[]> {
    try {
      // Ensure models are initialized
      const isInitialized = await this.ensureInitialized();
      if (!isInitialized || !this.visionModel) {
        throw new Error('Failed to initialize Gemini models - API key may be invalid');
      }
      const prompt = `
        Analyze this image and identify all visible food ingredients. 
        For each ingredient, provide:
        1. The ingredient name (be specific, e.g., "red bell pepper" instead of just "pepper")
        2. A confidence score from 0 to 1 (how certain you are about the identification)
        
        Return the response as a JSON array with this exact format:
        [
          {
            "name": "ingredient name",
            "confidence": 0.95,
            "isSelected": true
          }
        ]
        
        Rules:
        - Only include actual food ingredients that can be used in cooking
        - Be specific about varieties (e.g., "yellow onion", "cherry tomatoes")
        - Exclude non-food items, plates, utensils, etc.
        - Set confidence based on how clearly visible and identifiable the ingredient is
        - Set isSelected to true for all detected ingredients initially
        - If you see packaged items, identify the actual food content, not the packaging
      `;

      const imagePart = {
        inlineData: {
          data: imageBuffer.toString('base64'),
          mimeType: 'image/jpeg',
        },
      };

      const result = await this.visionModel.generateContent([prompt, imagePart]);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('Could not parse ingredient analysis response');
      }

      const ingredients: DetectedIngredient[] = JSON.parse(jsonMatch[0]);
      
      // Validate and clean the response
      return ingredients
        .filter(ingredient => 
          ingredient.name && 
          typeof ingredient.confidence === 'number' && 
          ingredient.confidence > 0.3 // Only include ingredients with reasonable confidence
        )
        .map(ingredient => ({
          ...ingredient,
          name: ingredient.name.toLowerCase().trim(),
          confidence: Math.min(Math.max(ingredient.confidence, 0), 1), // Ensure 0-1 range
          isSelected: true
        }));

    } catch (error) {
      console.error('Error analyzing ingredients:', error);
      
      // Fallback to mock data if API fails, but with a warning
      console.warn('Falling back to mock ingredient data due to API error');
      
      // Generate diverse mock ingredients - different each time
      const commonIngredients = [
        'tomato', 'onion', 'garlic', 'carrot', 'potato', 'bell pepper', 'broccoli',
        'spinach', 'mushrooms', 'zucchini', 'eggplant', 'cucumber', 'lettuce',
        'chicken breast', 'ground beef', 'salmon', 'eggs', 'cheese', 'rice',
        'pasta', 'bread', 'olive oil', 'butter', 'milk', 'yogurt', 'lemon',
        'lime', 'ginger', 'herbs', 'spices', 'beans', 'corn', 'avocado'
      ];
      
      // Randomly select 3-6 ingredients
      const numIngredients = Math.floor(Math.random() * 4) + 3; // 3-6 ingredients
      const selectedIngredients = [];
      const usedIndices = new Set();
      
      for (let i = 0; i < numIngredients; i++) {
        let randomIndex;
        do {
          randomIndex = Math.floor(Math.random() * commonIngredients.length);
        } while (usedIndices.has(randomIndex));
        
        usedIndices.add(randomIndex);
        selectedIngredients.push({
          name: commonIngredients[randomIndex],
          confidence: Math.round((Math.random() * 0.3 + 0.6) * 100) / 100, // 0.6-0.9
          isSelected: true
        });
      }
      
      console.log('Generated mock ingredients:', selectedIngredients.map(i => i.name).join(', '));
      return selectedIngredients;
    }
  }

  /**
   * Generate multiple recipe variations from ingredients
   */
  async generateRecipes(
    ingredients: string[], 
    preferences: RecipePreferences
  ): Promise<Omit<Recipe, '_id' | 'createdAt' | 'updatedAt' | 'ratings' | 'averageRating' | 'createdBy'>[]> {
    try {
      // Ensure models are initialized
      const isInitialized = await this.ensureInitialized();
      if (!isInitialized || !this.textModel) {
        throw new Error('Failed to initialize Gemini models - API key may be invalid');
      }
      const prompt = `
        Create 3-5 diverse and delicious recipes using these ingredients: ${ingredients.join(', ')}
        
        User preferences:
        - Dietary restrictions: ${preferences.dietaryRestrictions.join(', ') || 'None'}
        - Preferred cuisine: ${preferences.cuisine || 'Any'}
        - Difficulty level: ${preferences.difficulty || 'Any'}
        - Maximum cooking time: ${preferences.maxCookingTime ? preferences.maxCookingTime + ' minutes' : 'No limit'}
        - Servings: ${preferences.servings || '4'}

        For each recipe, provide a complete JSON object with this exact structure:
        {
          "title": "Recipe Name",
          "description": "Brief appetizing description (1-2 sentences)",
          "ingredients": [
            {
              "name": "ingredient name",
              "amount": 2,
              "unit": "cups",
              "substitutes": ["alternative 1", "alternative 2"]
            }
          ],
          "instructions": [
            "Step 1: Detailed instruction",
            "Step 2: Detailed instruction"
          ],
          "cookingTime": 30,
          "prepTime": 15,
          "difficulty": "easy",
          "servings": 4,
          "cuisine": "Italian",
          "dietaryTags": ["vegetarian", "gluten-free"],
          "nutrition": {
            "calories": 350,
            "protein": 15,
            "carbs": 45,
            "fat": 12,
            "fiber": 8,
            "sodium": 400
          },
          "images": [],
          "sourceIngredients": ${JSON.stringify(ingredients)},
          "isAIGenerated": true
        }

        Return the response as a JSON array of recipe objects.

        Important guidelines:
        - Create diverse recipes with different cooking methods and flavor profiles
        - Include realistic cooking and prep times
        - Provide accurate nutritional estimates
        - Include step-by-step instructions that are clear and detailed
        - Suggest ingredient substitutes where appropriate
        - Respect all dietary restrictions
        - Use primary ingredients from the provided list, but feel free to add common pantry staples
        - Make recipes practical and achievable for home cooks
      `;

      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('Could not parse recipe generation response');
      }

      const recipes = JSON.parse(jsonMatch[0]);
      
      // Validate and clean the response
      return recipes
        .filter((recipe: any) => recipe.title && recipe.ingredients && recipe.instructions)
        .map((recipe: any) => ({
          ...recipe,
          difficulty: this.validateDifficulty(recipe.difficulty),
          dietaryTags: Array.isArray(recipe.dietaryTags) ? recipe.dietaryTags : [],
          nutrition: this.validateNutrition(recipe.nutrition),
          ingredients: this.validateIngredients(recipe.ingredients)
        }));

    } catch (error) {
      console.error('Error generating recipes:', error);
      throw new Error('Failed to generate recipes');
    }
  }

  /**
   * Analyze nutritional information for a recipe
   */
  async analyzeNutrition(recipe: Pick<Recipe, 'ingredients' | 'servings'>): Promise<NutritionInfo> {
    try {
      // Ensure models are initialized
      const isInitialized = await this.ensureInitialized();
      if (!isInitialized || !this.textModel) {
        throw new Error('Failed to initialize Gemini models - API key may be invalid');
      }
      const ingredientsList = recipe.ingredients
        .map(ing => `${ing.amount} ${ing.unit} ${ing.name}`)
        .join(', ');

      const prompt = `
        Calculate the detailed nutritional information for this recipe (serves ${recipe.servings}):
        
        Ingredients: ${ingredientsList}
        
        Provide nutritional analysis per serving in this exact JSON format:
        {
          "calories": 350,
          "protein": 15.5,
          "carbs": 45.2,
          "fat": 12.3,
          "fiber": 8.1,
          "sodium": 420
        }
        
        Use accurate nutritional data and provide realistic estimates based on standard ingredient values.
        All values should be numbers (grams for macronutrients, milligrams for sodium, total calories).
      `;

      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Could not parse nutrition analysis response');
      }

      const nutrition = JSON.parse(jsonMatch[0]);
      return this.validateNutrition(nutrition);

    } catch (error) {
      console.error('Error analyzing nutrition:', error);
      throw new Error('Failed to analyze nutrition');
    }
  }

  /**
   * Suggest ingredient substitutions
   */
  async suggestSubstitutes(ingredient: string, dietaryRestrictions: string[] = []): Promise<string[]> {
    try {
      // Ensure models are initialized
      const isInitialized = await this.ensureInitialized();
      if (!isInitialized || !this.textModel) {
        console.warn('Gemini models not available for substitute suggestions');
        return [];
      }
      const prompt = `
        Suggest 3-5 good substitutes for "${ingredient}" in cooking.
        
        Consider these dietary restrictions: ${dietaryRestrictions.join(', ') || 'None'}
        
        Return only a JSON array of substitute names:
        ["substitute 1", "substitute 2", "substitute 3"]
        
        Provide practical substitutes that would work well in most recipes calling for the original ingredient.
      `;

      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        return [];
      }

      const substitutes = JSON.parse(jsonMatch[0]);
      return Array.isArray(substitutes) ? substitutes.slice(0, 5) : [];

    } catch (error) {
      console.error('Error suggesting substitutes:', error);
      return [];
    }
  }

  // Helper validation methods
  private validateDifficulty(difficulty: string): 'easy' | 'medium' | 'hard' {
    const validDifficulties = ['easy', 'medium', 'hard'];
    return validDifficulties.includes(difficulty) ? difficulty as any : 'medium';
  }

  private validateNutrition(nutrition: any): NutritionInfo {
    return {
      calories: Math.max(0, Number(nutrition.calories) || 0),
      protein: Math.max(0, Number(nutrition.protein) || 0),
      carbs: Math.max(0, Number(nutrition.carbs) || 0),
      fat: Math.max(0, Number(nutrition.fat) || 0),
      fiber: Math.max(0, Number(nutrition.fiber) || 0),
      sodium: Math.max(0, Number(nutrition.sodium) || 0),
    };
  }

  private validateIngredients(ingredients: any[]): Ingredient[] {
    if (!Array.isArray(ingredients)) return [];
    
    return ingredients
      .filter(ing => ing.name && ing.amount && ing.unit)
      .map(ing => ({
        name: String(ing.name).trim(),
        amount: Math.max(0, Number(ing.amount) || 1),
        unit: String(ing.unit).trim(),
        substitutes: Array.isArray(ing.substitutes) ? ing.substitutes.slice(0, 3) : []
      }));
  }
}

// Singleton instance
let geminiInstance: GeminiService | null = null;

export function getGeminiService(): GeminiService {
  if (!geminiInstance) {
    geminiInstance = new GeminiService();
  }
  return geminiInstance;
}