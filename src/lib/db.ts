import { MongoClient, Db, Collection, ObjectId, Document } from 'mongodb';
import { User, Recipe, RecipeSession, RecipeFilters } from '@/types';

class DatabaseService {
  private client: MongoClient | null = null;
  private db: Db | null = null;

  async connect(): Promise<void> {
    if (this.client && this.db) {
      return;
    }

    try {
      this.client = new MongoClient(process.env.MONGODB_URI!);
      await this.client.connect();
      this.db = this.client.db('smart-recipe-generator');
      console.log('Connected to MongoDB Atlas');
    } catch (error) {
      console.error('Failed to connect to MongoDB:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.close();
      this.client = null;
      this.db = null;
    }
  }

  private getCollection<T extends Document>(name: string): Collection<T> {
    if (!this.db) {
      throw new Error('Database not connected');
    }
    return this.db.collection<T>(name);
  }

  // User operations
  async createUser(user: Omit<User, '_id' | 'createdAt' | 'updatedAt'>): Promise<ObjectId> {
    const users = this.getCollection<User>('users');
    const now = new Date();
    const result = await users.insertOne({
      ...user,
      _id: new ObjectId(),
      createdAt: now,
      updatedAt: now,
    } as User);
    return result.insertedId;
  }

  async getUserById(id: ObjectId): Promise<User | null> {
    const users = this.getCollection<User>('users');
    return await users.findOne({ _id: id });
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const users = this.getCollection<User>('users');
    return await users.findOne({ email });
  }

  async updateUserPreferences(id: ObjectId, preferences: Partial<User>): Promise<void> {
    const users = this.getCollection<User>('users');
    await users.updateOne(
      { _id: id },
      { 
        $set: { 
          ...preferences, 
          updatedAt: new Date() 
        } 
      }
    );
  }

  // Recipe operations
  async createRecipe(recipe: Omit<Recipe, '_id' | 'createdAt' | 'updatedAt'>): Promise<ObjectId> {
    const recipes = this.getCollection<Recipe>('recipes');
    const now = new Date();
    const result = await recipes.insertOne({
      ...recipe,
      _id: new ObjectId(),
      createdAt: now,
      updatedAt: now,
    } as Recipe);
    return result.insertedId;
  }

  async getRecipes(filters: RecipeFilters = {}, page = 1, limit = 10): Promise<{
    recipes: Recipe[];
    total: number;
    hasMore: boolean;
  }> {
    const recipes = this.getCollection<Recipe>('recipes');
    const query: any = {};

    if (filters.cuisine) {
      query.cuisine = { $regex: filters.cuisine, $options: 'i' };
    }
    
    if (filters.difficulty) {
      query.difficulty = filters.difficulty;
    }
    
    if (filters.maxCookingTime) {
      query.cookingTime = { $lte: filters.maxCookingTime };
    }
    
    if (filters.dietaryTags && filters.dietaryTags.length > 0) {
      query.dietaryTags = { $in: filters.dietaryTags };
    }
    
    if (filters.ingredients && filters.ingredients.length > 0) {
      query['ingredients.name'] = { $in: filters.ingredients };
    }
    
    if (filters.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } },
        { 'ingredients.name': { $regex: filters.search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const [recipeResults, total] = await Promise.all([
      recipes.find(query)
        .sort({ averageRating: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .toArray(),
      recipes.countDocuments(query)
    ]);

    return {
      recipes: recipeResults,
      total,
      hasMore: skip + recipeResults.length < total
    };
  }

  async getRecipeById(id: ObjectId): Promise<Recipe | null> {
    const recipes = this.getCollection<Recipe>('recipes');
    return await recipes.findOne({ _id: id });
  }

  async updateRecipe(id: ObjectId, updates: Partial<Recipe>): Promise<void> {
    const recipes = this.getCollection<Recipe>('recipes');
    await recipes.updateOne(
      { _id: id },
      { 
        $set: { 
          ...updates, 
          updatedAt: new Date() 
        } 
      }
    );
  }

  async deleteRecipe(id: ObjectId): Promise<void> {
    const recipes = this.getCollection<Recipe>('recipes');
    await recipes.deleteOne({ _id: id });
  }

  async addRecipeRating(recipeId: ObjectId, rating: { userId: ObjectId; rating: number; comment?: string }): Promise<void> {
    const recipes = this.getCollection<Recipe>('recipes');
    const recipe = await recipes.findOne({ _id: recipeId });
    
    if (!recipe) {
      throw new Error('Recipe not found');
    }

    // Remove existing rating from this user
    const filteredRatings = recipe.ratings.filter(r => !r.userId.equals(rating.userId));
    
    // Add new rating
    const newRating = { ...rating, createdAt: new Date() };
    filteredRatings.push(newRating);
    
    // Calculate new average
    const averageRating = filteredRatings.reduce((sum, r) => sum + r.rating, 0) / filteredRatings.length;
    
    await recipes.updateOne(
      { _id: recipeId },
      { 
        $set: { 
          ratings: filteredRatings,
          averageRating,
          updatedAt: new Date() 
        } 
      }
    );
  }

  // Recipe Session operations
  async createRecipeSession(session: Omit<RecipeSession, '_id' | 'createdAt'>): Promise<ObjectId> {
    const sessions = this.getCollection<RecipeSession>('recipeSessions');
    const result = await sessions.insertOne({
      ...session,
      _id: new ObjectId(),
      createdAt: new Date(),
    } as RecipeSession);
    return result.insertedId;
  }

  async getRecipeSession(sessionId: string): Promise<RecipeSession | null> {
    const sessions = this.getCollection<RecipeSession>('recipeSessions');
    return await sessions.findOne({ sessionId });
  }

  async updateRecipeSession(sessionId: string, updates: Partial<RecipeSession>): Promise<void> {
    const sessions = this.getCollection<RecipeSession>('recipeSessions');
    await sessions.updateOne({ sessionId }, { $set: updates });
  }
}

// Singleton instance
let dbInstance: DatabaseService | null = null;
let connectionPromise: Promise<DatabaseService> | null = null;

export async function getDatabase(): Promise<DatabaseService> {
  if (dbInstance) {
    return dbInstance;
  }
  
  if (connectionPromise) {
    return connectionPromise;
  }
  
  connectionPromise = (async () => {
    const instance = new DatabaseService();
    await instance.connect();
    dbInstance = instance;
    connectionPromise = null;
    return instance;
  })();
  
  return connectionPromise;
}

export { DatabaseService };