import { ObjectId } from 'mongodb';

export interface User {
  _id: ObjectId;
  email: string;
  name: string;
  image?: string;
  dietaryPreferences: string[];
  allergies: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  favoriteRecipes: ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  dietaryPreferences: string[];
  allergies: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  image?: string;
  preferences?: UserPreferences;
}