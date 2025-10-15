# 🍳 Smart Recipe Generator

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-15-000000.svg?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg?logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38b2ac.svg?logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg?logo=mongodb)](https://mongodb.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-AI-4285f4.svg?logo=google)](https://ai.google.dev/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-7c3aed.svg)](https://clerk.com/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000.svg?logo=vercel)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**A comprehensive AI-powered recipe generation application that transforms your ingredients into delicious recipes with intelligent suggestions, meal planning, and nutritional analysis.**

[🚀 Live Demo](https://smart-recipe-generator-one-bice.vercel.app/) • [📖 Documentation](#-documentation) • [🎯 Features](#-features) • [⚡ Quick Start](#-quick-start) • [🛠️ Tech Stack](#️-tech-stack)

</div>

## 🎯 Project Overview

Smart Recipe Generator is a modern, full-stack web application that revolutionizes home cooking through artificial intelligence. Simply upload photos of your ingredients, and our AI will identify them and generate personalized recipes tailored to your dietary preferences and cooking skill level.

### 🌟 Why Smart Recipe Generator?

- **🤖 AI-Powered Intelligence**: Leverages Google Gemini Vision API for accurate ingredient recognition
- **🎨 Beautiful Design**: Modern, responsive interface built with Next.js 15 and Tailwind CSS
- **🔒 Secure Authentication**: Enterprise-grade authentication with Clerk
- **📱 Mobile-First**: Perfect experience across all devices
- **🌙 Theme Support**: Dark/light mode with system preference detection
- **⚡ Performance Optimized**: Built with modern web standards for lightning-fast performance

## ✨ Key Features

### 🎪 Core Functionality
- **📸 AI Ingredient Recognition**: Upload photos to automatically identify ingredients using Google Gemini Vision API
- **🧠 Smart Recipe Generation**: Generate multiple recipe variations from detected ingredients with AI assistance
- **👤 User Authentication**: Secure login and registration system with Clerk Authentication
- **💾 Recipe Management**: Save, rate, organize, and share your favorite recipes
- **📅 Meal Planning**: AI-assisted weekly meal planning with shopping list generation
- **📊 Nutritional Analysis**: Comprehensive nutrition facts and calorie tracking for all recipes
- **🥗 Dietary Support**: Full support for vegetarian, vegan, gluten-free, keto, paleo, and custom dietary restrictions

### 🚀 Advanced Features
- **🌓 Theme System**: Seamless dark/light theme toggle with system preference detection
- **📱 Mobile-First Design**: Responsive design optimized for all screen sizes and devices
- **🔍 Real-time Search**: Advanced search and filtering capabilities with instant results
- **📚 Recipe Collections**: Curated recipe collections, seasonal themes, and trending recipes
- **🖼️ Beautiful Imagery**: High-quality food photography integration with Unsplash API
- **⚡ Offline Support**: Progressive Web App (PWA) functionality for offline access
- **📈 Analytics Dashboard**: Track your cooking habits, favorite cuisines, and nutritional goals

## 📋 Table of Contents

- [🛠️ Tech Stack](#️-tech-stack)
- [⚡ Quick Start](#-quick-start)
- [🔧 Installation](#-installation)
- [⚙️ Configuration](#️-configuration)
- [📁 Project Structure](#-project-structure)
- [🗄️ Database Schema](#️-database-schema)
- [🌐 API Documentation](#-api-documentation)
- [🎨 Design System](#-design-system)
- [🧪 Testing](#-testing)
- [🚀 Deployment](#-deployment)
- [⚡ Performance](#-performance-optimizations)
- [🔐 Security](#-security-features)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router and React Server Components
- **Language**: TypeScript for type-safe development
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui for professional, accessible components
- **State Management**: React Context + Custom hooks
- **Forms**: React Hook Form with Zod validation
- **Authentication**: Clerk React SDK with middleware protection

### Backend
- **API**: Next.js API routes with Edge Runtime support
- **Database**: MongoDB Atlas with optimized indexing
- **AI/ML**: Google Gemini API for image analysis and text generation
- **Authentication**: Clerk webhooks for user synchronization
- **File Upload**: Next.js built-in file handling with image optimization
- **Validation**: Zod schemas for runtime type checking

### DevOps & Deployment
- **Hosting**: Vercel with automatic deployments
- **Database**: MongoDB Atlas cloud database
- **CDN**: Vercel Edge Network for global content delivery
- **Monitoring**: Built-in Vercel Analytics and Web Vitals
- **CI/CD**: GitHub Actions for automated testing and deployment

### External APIs & Services
- **Google Gemini AI**: Advanced image recognition and recipe generation
- **Clerk Authentication**: Complete authentication and user management
- **Unsplash API**: High-quality food and ingredient photography
- **Nutritional Data**: Integrated nutrition database for accurate analysis

## ⚡ Quick Start

### Prerequisites
- **Node.js** 18.17.0 or later
- **npm**, **yarn**, or **pnpm** package manager
- **MongoDB Atlas** account (free tier available)
- **Google Cloud Platform** account for Gemini API
- **Clerk** account for authentication

### 1. Clone and Install
```bash
# Clone the repository
git clone https://github.com/yourusername/smart-recipe-generator.git
cd smart-recipe-generator

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.local.example .env.local

# Edit with your credentials
nano .env.local
```

### 3. Configure Services

#### MongoDB Atlas Setup
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier M0)
3. Create database user and get connection string
4. Add your IP to network access list

#### Google Gemini API Setup
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create new project or select existing
3. Enable Gemini API and create API key
4. Add billing information (required for API usage)

#### Clerk Authentication Setup
1. Create account at [Clerk](https://clerk.com)
2. Create new application
3. Configure authentication methods
4. Set up webhooks for user sync
5. Get publishable and secret keys

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application running!

## 🔧 Installation

### Detailed Setup Guide

#### 1. System Requirements
```bash
# Check Node.js version (18.17.0+)
node --version

# Check npm version
npm --version

# Verify Git installation
git --version
```

#### 2. Project Setup
```bash
# Clone with SSH (recommended)
git clone git@github.com:yourusername/smart-recipe-generator.git

# Or clone with HTTPS
git clone https://github.com/yourusername/smart-recipe-generator.git

# Navigate to project directory
cd smart-recipe-generator

# Install dependencies with exact versions
npm ci
```

#### 3. Database Setup
```bash
# Install MongoDB CLI (optional)
npm install -g mongodb

# Test connection (replace with your URI)
mongosh "your-mongodb-connection-string"
```

#### 4. Development Tools (Optional)
```bash
# Install development tools globally
npm install -g @vercel/cli
npm install -g typescript
npm install -g eslint

# Install VS Code extensions (recommended)
# - ES7+ React/Redux/React-Native snippets
# - Tailwind CSS IntelliSense
# - TypeScript Importer
# - Auto Rename Tag
# - Bracket Pair Colorizer
```

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```bash
# ====================================
# DATABASE CONFIGURATION
# ====================================
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-recipe-generator?retryWrites=true&w=majority

# ====================================
# AI/ML CONFIGURATION
# ====================================
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here

# ====================================
# AUTHENTICATION CONFIGURATION
# ====================================
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_clerk_secret_key_here
CLERK_WEBHOOK_SECRET=whsec_your_clerk_webhook_secret_here

# ====================================
# CLERK URL CONFIGURATION
# ====================================
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# ====================================
# APPLICATION CONFIGURATION
# ====================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# ====================================
# EXTERNAL APIs (OPTIONAL)
# ====================================
UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
NUTRITIONIX_APP_ID=your_nutritionix_app_id_here
NUTRITIONIX_API_KEY=your_nutritionix_api_key_here

# ====================================
# DEVELOPMENT CONFIGURATION
# ====================================
NEXT_PUBLIC_DEBUG_MODE=true
NEXT_PUBLIC_ANALYTICS_ENABLED=false
```

### Production Environment Variables

For production deployment, ensure these additional variables:

```bash
# Production-specific
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_ANALYTICS_ENABLED=true

# Security
NEXTAUTH_SECRET=your_nextauth_secret_for_production

# Performance
DATABASE_CONNECTION_LIMIT=10
API_RATE_LIMIT=100

# Monitoring
VERCEL_ANALYTICS_ID=your_vercel_analytics_id
SENTRY_DSN=your_sentry_dsn_for_error_tracking
```

## 📁 Project Structure

```
smart-recipe-generator/
├── public/                           # Static assets
│   ├── icons/                        # App icons and favicons
│   ├── images/                       # Static images and illustrations
│   └── manifest.json                 # PWA manifest
├── src/                              # Source code
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Authentication route group
│   │   │   ├── sign-in/              # Sign in page
│   │   │   │   └── page.tsx
│   │   │   └── sign-up/              # Sign up page
│   │   │       └── page.tsx
│   │   ├── (dashboard)/              # Protected dashboard routes
│   │   │   ├── dashboard/            # Main dashboard
│   │   │   │   ├── page.tsx
│   │   │   │   ├── recipes/          # Recipe management
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── [id]/         # Individual recipe
│   │   │   │   │   │   ├── page.tsx
│   │   │   │   │   │   └── edit/
│   │   │   │   │   │       └── page.tsx
│   │   │   │   │   └── new/          # Create new recipe
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── meal-plans/       # Meal planning
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── analytics/        # User analytics
│   │   │   │   │   └── page.tsx
│   │   │   │   └── profile/          # User profile settings
│   │   │   │       └── page.tsx
│   │   │   └── layout.tsx            # Dashboard layout
│   │   ├── api/                      # API routes
│   │   │   ├── auth/                 # Authentication endpoints
│   │   │   │   └── clerk/
│   │   │   │       └── webhook/
│   │   │   │           └── route.ts
│   │   │   ├── recipes/              # Recipe CRUD operations
│   │   │   │   ├── route.ts
│   │   │   │   ├── generate/
│   │   │   │   │   └── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── ingredients/          # Ingredient recognition
│   │   │   │   ├── analyze/
│   │   │   │   │   └── route.ts
│   │   │   │   └── search/
│   │   │   │       └── route.ts
│   │   │   ├── nutrition/            # Nutritional data
│   │   │   │   └── route.ts
│   │   │   └── meal-plans/           # Meal planning
│   │   │       └── route.ts
│   │   ├── globals.css               # Global styles and Tailwind imports
│   │   ├── layout.tsx                # Root layout with providers
│   │   ├── page.tsx                  # Landing page
│   │   ├── loading.tsx               # Global loading UI
│   │   └── not-found.tsx             # 404 page
│   ├── components/                   # Reusable React components
│   │   ├── ui/                       # Shadcn/ui base components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   ├── forms/                    # Form components
│   │   │   ├── recipe-form.tsx
│   │   │   ├── ingredient-form.tsx
│   │   │   └── user-preferences-form.tsx
│   │   ├── recipe/                   # Recipe-specific components
│   │   │   ├── recipe-card.tsx
│   │   │   ├── recipe-grid.tsx
│   │   │   ├── ingredient-list.tsx
│   │   │   ├── nutrition-facts.tsx
│   │   │   └── cooking-instructions.tsx
│   │   ├── navigation/               # Navigation components
│   │   │   ├── header.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── mobile-nav.tsx
│   │   │   └── breadcrumbs.tsx
│   │   ├── dashboard/                # Dashboard-specific components
│   │   │   ├── stats-cards.tsx
│   │   │   ├── recent-recipes.tsx
│   │   │   ├── meal-calendar.tsx
│   │   │   └── quick-actions.tsx
│   │   ├── common/                   # Common utility components
│   │   │   ├── loading-spinner.tsx
│   │   │   ├── error-boundary.tsx
│   │   │   ├── image-upload.tsx
│   │   │   └── theme-toggle.tsx
│   │   └── providers/                # Context providers
│   │       ├── theme-provider.tsx
│   │       ├── auth-provider.tsx
│       └── query-provider.tsx
│   ├── lib/                          # Utility libraries and configurations
│   │   ├── auth.ts                   # Authentication utilities
│   │   ├── db.ts                     # MongoDB connection and utilities
│   │   ├── gemini.ts                 # Google Gemini API client
│   │   ├── utils.ts                  # General utility functions
│   │   ├── constants.ts              # Application constants
│   │   ├── validations.ts            # Zod schema validations
│   │   └── middleware.ts             # Next.js middleware
│   ├── types/                        # TypeScript type definitions
│   │   ├── recipe.ts                 # Recipe-related types
│   │   ├── user.ts                   # User-related types
│   │   ├── api.ts                    # API response types
│   │   ├── database.ts               # Database model types
│   │   └── global.ts                 # Global type definitions
│   ├── hooks/                        # Custom React hooks
│   │   ├── use-auth.ts               # Authentication hook
│   │   ├── use-recipes.ts            # Recipe management hook
│   │   ├── use-local-storage.ts      # Local storage hook
│   │   ├── use-debounce.ts           # Debounce hook
│   │   └── use-theme.ts              # Theme management hook
│   └── styles/                       # Additional styling files
│       ├── components.css            # Component-specific styles
│       └── utilities.css             # Custom utility classes
├── tests/                            # Test files
│   ├── __mocks__/                    # Test mocks
│   ├── components/                   # Component tests
│   ├── pages/                        # Page tests
│   ├── api/                          # API tests
│   └── utils/                        # Utility function tests
├── docs/                             # Documentation
│   ├── API.md                        # API documentation
│   ├── DEPLOYMENT.md                 # Deployment guide
│   └── CONTRIBUTING.md               # Contributing guidelines
├── .env.local.example                # Environment variables template
├── .gitignore                        # Git ignore rules
├── .eslintrc.json                    # ESLint configuration
├── .prettierrc                       # Prettier configuration
├── next.config.js                    # Next.js configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Project dependencies and scripts
├── LICENSE                           # MIT license
└── README.md                         # Project documentation
```

## 🗄️ Database Schema

### Collections Overview

```typescript
// Database: smart_recipe_generator
// Collections: users, recipes, meal_plans, user_preferences, recipe_ratings
```

### Users Collection
```typescript
interface User {
  _id: ObjectId;
  clerkUserId: string;              // Clerk user identifier
  email: string;                    // User email address
  firstName?: string;               // User's first name
  lastName?: string;                // User's last name
  profileImage?: string;            // Profile picture URL
  dietaryPreferences: string[];     // ['vegetarian', 'gluten-free', 'keto']
  allergies: string[];              // ['nuts', 'dairy', 'shellfish']
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  favoriteRecipes: ObjectId[];      // Array of recipe IDs
  cookingGoals: string[];           // ['lose-weight', 'build-muscle', 'eat-healthier']
  preferredCuisines: string[];      // ['italian', 'asian', 'mediterranean']
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt: Date;
  isActive: boolean;
}
```

### Recipes Collection
```typescript
interface Recipe {
  _id: ObjectId;
  title: string;                    // Recipe title
  description: string;              // Brief recipe description
  ingredients: Ingredient[];        // Array of ingredients with quantities
  instructions: string[];           // Step-by-step cooking instructions
  cookingTime: number;              // Cooking time in minutes
  prepTime: number;                 // Preparation time in minutes
  totalTime: number;                // Total time (prep + cooking)
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;                 // Number of servings
  cuisine: string;                  // Cuisine type ('italian', 'asian', etc.)
  category: string;                 // Recipe category ('main-dish', 'dessert', etc.)
  dietaryTags: string[];            // Dietary restriction tags
  nutrition: NutritionInfo;         // Nutritional information
  images: string[];                 // Array of image URLs
  ratings: Rating[];                // User ratings and reviews
  averageRating: number;            // Calculated average rating
  ratingCount: number;              // Total number of ratings
  createdBy: ObjectId;              // User who created the recipe
  isAIGenerated: boolean;           // Whether recipe was AI-generated
  isPublic: boolean;                // Whether recipe is publicly visible
  tags: string[];                   // General tags for searchability
  createdAt: Date;
  updatedAt: Date;
  viewCount: number;                // Number of times viewed
  saveCount: number;                // Number of times saved
}

interface Ingredient {
  name: string;                     // Ingredient name
  amount: number;                   // Quantity amount
  unit: string;                     // Unit of measurement ('cups', 'grams', etc.)
  notes?: string;                   // Optional preparation notes
  isOptional: boolean;              // Whether ingredient is optional
}

interface NutritionInfo {
  calories: number;                 // Calories per serving
  protein: number;                  // Protein in grams
  carbohydrates: number;            // Carbs in grams
  fat: number;                      // Fat in grams
  fiber: number;                    // Fiber in grams
  sugar: number;                    // Sugar in grams
  sodium: number;                   // Sodium in milligrams
  cholesterol: number;              // Cholesterol in milligrams
  vitamins: { [key: string]: number }; // Vitamin content
  minerals: { [key: string]: number }; // Mineral content
}

interface Rating {
  userId: ObjectId;                 // User who rated
  rating: number;                   // Rating (1-5)
  review?: string;                  // Optional review text
  createdAt: Date;
  helpfulVotes: number;             // Number of helpful votes
}
```

### Meal Plans Collection
```typescript
interface MealPlan {
  _id: ObjectId;
  userId: ObjectId;                 // Owner of the meal plan
  title: string;                    // Meal plan name
  description?: string;             // Optional description
  startDate: Date;                  // Plan start date
  endDate: Date;                    // Plan end date
  meals: MealPlanDay[];             // Daily meal schedules
  shoppingList: ShoppingItem[];     // Generated shopping list
  totalNutrition: NutritionInfo;    // Aggregated nutrition info
  preferences: {
    targetCalories?: number;        // Daily calorie target
    mealsPerDay: number;            // Number of meals per day
    includeMealTypes: string[];     // ['breakfast', 'lunch', 'dinner', 'snack']
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface MealPlanDay {
  date: Date;
  meals: {
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    recipeId: ObjectId;
    servings: number;
    scheduledTime?: string;         // Optional meal time
  }[];
}

interface ShoppingItem {
  ingredient: string;               // Ingredient name
  amount: number;                   // Total quantity needed
  unit: string;                     // Unit of measurement
  category: string;                 // Grocery category ('produce', 'dairy', etc.)
  isPurchased: boolean;             // Shopping list checkbox state
  estimatedCost?: number;           // Optional price estimation
}
```

### User Preferences Collection
```typescript
interface UserPreferences {
  _id: ObjectId;
  userId: ObjectId;                 // Reference to user
  notifications: {
    email: boolean;                 // Email notifications enabled
    push: boolean;                  // Push notifications enabled
    mealReminders: boolean;         // Meal time reminders
    weeklyMealPlan: boolean;        // Weekly meal plan notifications
  };
  privacy: {
    profileVisibility: 'public' | 'friends' | 'private';
    shareRecipes: boolean;          // Allow recipe sharing
    shareMealPlans: boolean;        // Allow meal plan sharing
  };
  ui: {
    theme: 'light' | 'dark' | 'system';
    language: string;               // User's preferred language
    measurementUnit: 'metric' | 'imperial';
    defaultServings: number;        // Default recipe servings
  };
  cooking: {
    maxCookingTime: number;         // Maximum acceptable cooking time
    preferredDifficulty: string[];  // Preferred difficulty levels
    avoidIngredients: string[];     // Ingredients to avoid
    favoriteIngredients: string[];  // Preferred ingredients
  };
  updatedAt: Date;
}
```

### Database Indexes

```typescript
// Optimized indexes for performance
const indexes = {
  users: [
    { clerkUserId: 1 },             // Unique index for Clerk integration
    { email: 1 },                   // Unique index for email lookups
    { createdAt: -1 }               // For user registration analytics
  ],
  recipes: [
    { createdBy: 1, createdAt: -1 }, // User's recipes sorted by date
    { isPublic: 1, averageRating: -1 }, // Public recipes by rating
    { dietaryTags: 1 },             // Filter by dietary restrictions
    { cuisine: 1, category: 1 },    // Filter by cuisine and category
    { title: 'text', description: 'text', 'ingredients.name': 'text' }, // Text search
    { createdAt: -1 },              // Recent recipes
    { averageRating: -1, ratingCount: -1 } // Popular recipes
  ],
  meal_plans: [
    { userId: 1, createdAt: -1 },   // User's meal plans
    { userId: 1, isActive: 1 },     // Active meal plans
    { startDate: 1, endDate: 1 }    // Date range queries
  ]
};
```

## 🌐 API Documentation

### Authentication Endpoints

#### Clerk Webhook
```http
POST /api/auth/clerk/webhook
Content-Type: application/json
Authorization: Bearer <clerk_webhook_secret>

Description: Handles user creation, updates, and deletion from Clerk
```

### Recipe Endpoints

#### Get Recipes
```http
GET /api/recipes
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 12, max: 50)
  - cuisine: string (optional)
  - difficulty: string (optional)
  - dietaryTags: string[] (optional)
  - maxCookingTime: number (optional)
  - search: string (optional)
  - sortBy: 'createdAt' | 'rating' | 'cookingTime' (default: 'createdAt')
  - sortOrder: 'asc' | 'desc' (default: 'desc')

Response: {
  "recipes": Recipe[],
  "pagination": {
    "currentPage": number,
    "totalPages": number,
    "totalRecipes": number,
    "hasNextPage": boolean,
    "hasPrevPage": boolean
  }
}
```

#### Generate Recipes from Ingredients
```http
POST /api/recipes/generate
Content-Type: application/json
Authorization: Bearer <clerk_session_token>

Request Body: {
  "ingredients": string[],
  "dietaryRestrictions": string[],
  "cuisinePreference": string,
  "difficulty": string,
  "maxCookingTime": number,
  "servings": number
}

Response: {
  "recipes": Recipe[],
  "generationTime": number,
  "ingredientsUsed": string[]
}
```

#### Create Recipe
```http
POST /api/recipes
Content-Type: application/json
Authorization: Bearer <clerk_session_token>

Request Body: Recipe (without _id, createdAt, updatedAt)

Response: {
  "recipe": Recipe,
  "message": "Recipe created successfully"
}
```

#### Get Single Recipe
```http
GET /api/recipes/[id]
Path Parameters:
  - id: string (recipe ObjectId)

Response: {
  "recipe": Recipe,
  "similarRecipes": Recipe[] (optional),
  "userRating": Rating (if user has rated)
}
```

#### Update Recipe
```http
PUT /api/recipes/[id]
Content-Type: application/json
Authorization: Bearer <clerk_session_token>

Request Body: Partial<Recipe>

Response: {
  "recipe": Recipe,
  "message": "Recipe updated successfully"
}
```

#### Delete Recipe
```http
DELETE /api/recipes/[id]
Authorization: Bearer <clerk_session_token>

Response: {
  "message": "Recipe deleted successfully"
}
```

### Ingredient Recognition Endpoints

#### Analyze Ingredient Image
```http
POST /api/ingredients/analyze
Content-Type: multipart/form-data
Authorization: Bearer <clerk_session_token>

Form Data:
  - image: File (image file, max 10MB)
  - confidence_threshold: number (optional, default: 0.7)

Response: {
  "ingredients": [
    {
      "name": string,
      "confidence": number,
      "category": string,
      "nutritionInfo": NutritionInfo
    }
  ],
  "processingTime": number,
  "imageAnalysis": {
    "dimensions": { width: number, height: number },
    "format": string,
    "quality": 'high' | 'medium' | 'low'
  }
}
```

#### Search Ingredients
```http
GET /api/ingredients/search
Query Parameters:
  - q: string (search query)
  - limit: number (default: 10, max: 50)
  - category: string (optional)

Response: {
  "ingredients": [
    {
      "name": string,
      "category": string,
      "commonNames": string[],
      "nutritionInfo": NutritionInfo,
      "seasonality": string[]
    }
  ]
}
```

### Meal Planning Endpoints

#### Get Meal Plans
```http
GET /api/meal-plans
Query Parameters:
  - active: boolean (optional)
  - startDate: string (ISO date, optional)
  - endDate: string (ISO date, optional)

Authorization: Bearer <clerk_session_token>

Response: {
  "mealPlans": MealPlan[]
}
```

#### Create Meal Plan
```http
POST /api/meal-plans
Content-Type: application/json
Authorization: Bearer <clerk_session_token>

Request Body: {
  "title": string,
  "description": string,
  "startDate": string,
  "endDate": string,
  "preferences": {
    "targetCalories": number,
    "mealsPerDay": number,
    "includeMealTypes": string[],
    "dietaryRestrictions": string[]
  }
}

Response: {
  "mealPlan": MealPlan,
  "message": "Meal plan created successfully"
}
```

### Nutrition Endpoints

#### Get Nutrition Info
```http
GET /api/nutrition
Query Parameters:
  - ingredients: string[] (array of ingredient names)
  - amounts: number[] (corresponding amounts)
  - units: string[] (corresponding units)

Response: {
  "totalNutrition": NutritionInfo,
  "perIngredient": [
    {
      "ingredient": string,
      "nutrition": NutritionInfo
    }
  ]
}
```

### Error Handling

All API endpoints return consistent error responses:

```typescript
interface ErrorResponse {
  error: {
    message: string;
    code: string;
    details?: any;
  };
  timestamp: string;
  path: string;
}

// Common HTTP Status Codes:
// 400 - Bad Request (validation errors)
// 401 - Unauthorized (missing or invalid auth token)
// 403 - Forbidden (insufficient permissions)
// 404 - Not Found (resource doesn't exist)
// 429 - Too Many Requests (rate limiting)
// 500 - Internal Server Error (server issues)
```

## 🎨 Design System

### Color Palette

```css
/* Primary Colors - Cooking & Food Theme */
:root {
  /* Orange - Primary brand color for food/cooking */
  --primary-50: #fff7ed;
  --primary-100: #ffedd5;
  --primary-500: #f97316;    /* Main primary color */
  --primary-600: #ea580c;
  --primary-900: #9a3412;
  
  /* Green - Fresh ingredients and healthy eating */
  --secondary-50: #f0fdf4;
  --secondary-100: #dcfce7;
  --secondary-500: #22c55e;  /* Secondary color */
  --secondary-600: #16a34a;
  --secondary-900: #14532d;
  
  /* Pink/Rose - Creative cooking and favorites */
  --accent-50: #fdf2f8;
  --accent-100: #fce7f3;
  --accent-500: #ec4899;     /* Accent color */
  --accent-600: #db2777;
  --accent-900: #831843;
  
  /* Neutral Colors - Clean, modern interface */
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-500: #6b7280;
  --gray-700: #374151;
  --gray-900: #111827;
}

/* Dark Mode Colors */
[data-theme="dark"] {
  --background: #0f172a;     /* Dark slate background */
  --foreground: #f8fafc;     /* Light text */
  --card: #1e293b;           /* Card backgrounds */
  --muted: #334155;          /* Muted elements */
}

/* Light Mode Colors */
[data-theme="light"] {
  --background: #ffffff;     /* Pure white background */
  --foreground: #1e293b;     /* Dark text */
  --card: #f8fafc;           /* Light card backgrounds */
  --muted: #94a3b8;          /* Muted elements */
}
```

### Typography System

```css
/* Font Families */
.font-sans {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.font-mono {
  font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
}

/* Typography Scale */
.text-xs    { font-size: 0.75rem; line-height: 1rem; }      /* 12px */
.text-sm    { font-size: 0.875rem; line-height: 1.25rem; }  /* 14px */
.text-base  { font-size: 1rem; line-height: 1.5rem; }       /* 16px */
.text-lg    { font-size: 1.125rem; line-height: 1.75rem; }  /* 18px */
.text-xl    { font-size: 1.25rem; line-height: 1.75rem; }   /* 20px */
.text-2xl   { font-size: 1.5rem; line-height: 2rem; }       /* 24px */
.text-3xl   { font-size: 1.875rem; line-height: 2.25rem; }  /* 30px */
.text-4xl   { font-size: 2.25rem; line-height: 2.5rem; }    /* 36px */

/* Font Weights */
.font-normal    { font-weight: 400; }
.font-medium    { font-weight: 500; }
.font-semibold  { font-weight: 600; }
.font-bold      { font-weight: 700; }
```

### Component Styles

#### Buttons
```css
/* Primary Button */
.btn-primary {
  @apply bg-primary-500 hover:bg-primary-600 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
}

/* Secondary Button */
.btn-secondary {
  @apply bg-white hover:bg-gray-50 text-gray-900 font-medium px-4 py-2 rounded-lg border border-gray-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
}

/* Icon Button */
.btn-icon {
  @apply p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2;
}
```

#### Cards
```css
/* Recipe Card */
.recipe-card {
  @apply bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-200 dark:border-gray-700;
}

/* Stats Card */
.stats-card {
  @apply bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-lg p-6 border border-primary-200 dark:border-primary-800;
}
```

#### Forms
```css
/* Input Field */
.form-input {
  @apply w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400;
}

/* Label */
.form-label {
  @apply block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1;
}

/* Error Message */
.form-error {
  @apply text-sm text-red-600 dark:text-red-400 mt-1;
}
```

### Spacing System

```css
/* Consistent spacing scale */
.space-y-1 > * + *  { margin-top: 0.25rem; }  /* 4px */
.space-y-2 > * + *  { margin-top: 0.5rem; }   /* 8px */
.space-y-3 > * + *  { margin-top: 0.75rem; }  /* 12px */
.space-y-4 > * + *  { margin-top: 1rem; }     /* 16px */
.space-y-6 > * + *  { margin-top: 1.5rem; }   /* 24px */
.space-y-8 > * + *  { margin-top: 2rem; }     /* 32px */
```

### Responsive Breakpoints

```css
/* Tailwind breakpoints */
/* sm: 640px and up */
/* md: 768px and up */
/* lg: 1024px and up */
/* xl: 1280px and up */
/* 2xl: 1536px and up */

/* Custom responsive components */
.container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.recipe-grid {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6;
}
```

### Animation & Transitions

```css
/* Page transitions */
.page-enter {
  opacity: 0;
  transform: translateY(20px);
}

.page-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 300ms ease-out, transform 300ms ease-out;
}

/* Loading animations */
.spinner {
  @apply animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500;
}

.pulse {
  @apply animate-pulse bg-gray-200 dark:bg-gray-700 rounded;
}

/* Hover effects */
.hover-lift {
  @apply transition-transform duration-200 hover:-translate-y-1;
}

.hover-glow {
  @apply transition-shadow duration-200 hover:shadow-lg hover:shadow-primary-500/25;
}
```

## 🧪 Testing

### Testing Strategy

Our comprehensive testing approach ensures reliability and maintainability:

- **Unit Tests**: Individual component and utility function testing
- **Integration Tests**: API endpoints and database operations
- **E2E Tests**: Full user workflow testing
- **Visual Regression Tests**: UI consistency across browsers
- **Performance Tests**: Load testing and optimization validation

### Test Setup

```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event

# Install E2E testing tools
npm install --save-dev playwright @playwright/test

# Install API testing tools
npm install --save-dev supertest
```

### Running Tests

```bash
# Unit and Integration Tests
npm run test              # Run all tests
npm run test:watch        # Run tests in watch mode
npm run test:coverage     # Run tests with coverage report
npm run test:ui           # Run tests with UI interface

# E2E Tests
npm run test:e2e          # Run E2E tests
npm run test:e2e:ui       # Run E2E tests with UI
npm run test:e2e:headed   # Run E2E tests in headed mode

# Specific test suites
npm run test:components   # Test React components
npm run test:api          # Test API endpoints
npm run test:utils        # Test utility functions
```

### Test Examples

#### Component Testing
```typescript
// tests/components/recipe-card.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { RecipeCard } from '@/components/recipe/recipe-card';
import { mockRecipe } from '@/tests/__mocks__/recipe';

describe('RecipeCard', () => {
  it('renders recipe information correctly', () => {
    render(<RecipeCard recipe={mockRecipe} />);
    
    expect(screen.getByText(mockRecipe.title)).toBeInTheDocument();
    expect(screen.getByText(`${mockRecipe.cookingTime} min`)).toBeInTheDocument();
    expect(screen.getByText(mockRecipe.difficulty)).toBeInTheDocument();
  });

  it('handles save recipe action', async () => {
    const onSave = jest.fn();
    render(<RecipeCard recipe={mockRecipe} onSave={onSave} />);
    
    const saveButton = screen.getByRole('button', { name: /save recipe/i });
    fireEvent.click(saveButton);
    
    expect(onSave).toHaveBeenCalledWith(mockRecipe._id);
  });

  it('displays rating stars correctly', () => {
    render(<RecipeCard recipe={mockRecipe} />);
    
    const stars = screen.getAllByTestId('rating-star');
    expect(stars).toHaveLength(5);
    expect(stars.filter(star => star.classList.contains('filled'))).toHaveLength(mockRecipe.averageRating);
  });
});
```

#### API Testing
```typescript
// tests/api/recipes.test.ts
import { createMocks } from 'node-mocks-http';
import handler from '@/app/api/recipes/route';
import { connectToDatabase } from '@/lib/db';
import { mockUser, mockRecipe } from '@/tests/__mocks__';

jest.mock('@/lib/db');
jest.mock('@clerk/nextjs', () => ({
  auth: () => ({ userId: mockUser.clerkUserId })
}));

describe('/api/recipes', () => {
  beforeEach(() => {
    (connectToDatabase as jest.Mock).mockResolvedValue({
      db: {
        collection: jest.fn().mockReturnValue({
          find: jest.fn().mockReturnValue({
            toArray: jest.fn().mockResolvedValue([mockRecipe])
          }),
          insertOne: jest.fn().mockResolvedValue({
            insertedId: mockRecipe._id
          })
        })
      }
    });
  });

  it('GET /api/recipes returns recipes successfully', async () => {
    const { req, res } = createMocks({ method: 'GET' });
    
    await handler(req, res);
    
    expect(res._getStatusCode()).toBe(200);
    const data = JSON.parse(res._getData());
    expect(data.recipes).toHaveLength(1);
    expect(data.recipes[0].title).toBe(mockRecipe.title);
  });

  it('POST /api/recipes creates recipe successfully', async () => {
    const newRecipe = { ...mockRecipe, _id: undefined };
    const { req, res } = createMocks({
      method: 'POST',
      body: newRecipe
    });
    
    await handler(req, res);
    
    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data.recipe.title).toBe(newRecipe.title);
  });

  it('handles validation errors correctly', async () => {
    const invalidRecipe = { title: '' }; // Missing required fields
    const { req, res } = createMocks({
      method: 'POST',
      body: invalidRecipe
    });
    
    await handler(req, res);
    
    expect(res._getStatusCode()).toBe(400);
    const data = JSON.parse(res._getData());
    expect(data.error.message).toContain('validation');
  });
});
```

#### E2E Testing
```typescript
// tests/e2e/recipe-generation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Recipe Generation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Sign in user before each test
    await page.goto('/sign-in');
    await page.fill('[data-testid="email-input"]', 'test@example.com');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.click('[data-testid="sign-in-button"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('generates recipes from uploaded image', async ({ page }) => {
    // Navigate to recipe generation page
    await page.goto('/dashboard/recipes/new');
    
    // Upload ingredient image
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles('tests/fixtures/ingredients.jpg');
    
    // Wait for ingredient recognition
    await expect(page.locator('[data-testid="recognized-ingredients"]')).toBeVisible();
    
    // Check that ingredients are detected
    await expect(page.locator('[data-testid="ingredient-item"]')).toHaveCount.greaterThan(0);
    
    // Generate recipes
    await page.click('[data-testid="generate-recipes-button"]');
    
    // Wait for recipe generation
    await expect(page.locator('[data-testid="generated-recipes"]')).toBeVisible();
    
    // Verify recipes are displayed
    await expect(page.locator('[data-testid="recipe-card"]')).toHaveCount.greaterThan(0);
    
    // Save a recipe
    await page.locator('[data-testid="recipe-card"]').first().click();
    await page.click('[data-testid="save-recipe-button"]');
    
    // Verify recipe is saved
    await expect(page.locator('[data-testid="save-success-message"]')).toBeVisible();
  });

  test('handles ingredient recognition errors gracefully', async ({ page }) => {
    await page.goto('/dashboard/recipes/new');
    
    // Upload invalid image
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles('tests/fixtures/invalid-image.txt');
    
    // Check error handling
    await expect(page.locator('[data-testid="upload-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="upload-error"]')).toContainText('Invalid file type');
  });
});
```

### Test Configuration

```javascript
// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testEnvironment: 'jest-environment-jsdom',
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/app/**/layout.tsx',
    '!src/app/**/loading.tsx',
    '!src/app/**/not-found.tsx',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};

module.exports = createJestConfig(customJestConfig);
```

```javascript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

## 🚀 Deployment

### Production Deployment Guide

#### Vercel Deployment (Recommended)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel --prod
   ```

2. **Environment Variables Setup**
   
   In your Vercel dashboard, add all environment variables:

   ```bash
   # Required Production Variables
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-recipe-generator?retryWrites=true&w=majority
   GOOGLE_GEMINI_API_KEY=your_production_gemini_api_key
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_your_live_clerk_key
   CLERK_SECRET_KEY=sk_live_your_live_clerk_secret
   CLERK_WEBHOOK_SECRET=whsec_your_production_webhook_secret
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   NODE_ENV=production
   
   # Optional Production Variables
   UNSPLASH_ACCESS_KEY=your_unsplash_key
   VERCEL_ANALYTICS_ID=your_vercel_analytics_id
   SENTRY_DSN=your_sentry_dsn
   ```

3. **Domain Configuration**
   - Add custom domain in Vercel dashboard
   - Configure DNS settings
   - SSL certificate is automatically managed

4. **Build Optimization**
   ```javascript
   // next.config.js - Production optimizations
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     experimental: {
       appDir: true,
     },
     images: {
       domains: ['images.unsplash.com', 'img.clerk.com'],
       formats: ['image/webp', 'image/avif'],
     },
     compiler: {
       removeConsole: process.env.NODE_ENV === 'production',
     },
     poweredByHeader: false,
     compress: true,
   };

   module.exports = nextConfig;
   ```

#### Alternative Deployment Options

##### Netlify Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build project
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

##### Railway Deployment
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway add mongodb
railway deploy
```

##### DigitalOcean App Platform
```yaml
# .do/app.yaml
name: smart-recipe-generator
services:
- name: web
  source_dir: /
  github:
    repo: yourusername/smart-recipe-generator
    branch: main
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  envs:
  - key: NODE_ENV
    value: production
  - key: MONGODB_URI
    value: ${DATABASE_URL}
databases:
- name: mongodb-cluster
  engine: MONGODB
  version: "5"
```

### Database Deployment

#### MongoDB Atlas Production Setup

1. **Create Production Cluster**
   ```bash
   # Recommended configuration for production
   Cluster Tier: M10 or higher (for production workloads)
   Region: Choose closest to your users
   MongoDB Version: Latest stable (7.0+)
   ```

2. **Security Configuration**
   ```bash
   # Network Access
   - Add your application's IP addresses
   - Consider using VPC peering for enhanced security
   
   # Database Access
   - Create dedicated database user for production
   - Use strong passwords
   - Limit user permissions to necessary operations
   ```

3. **Performance Optimization**
   ```javascript
   // Connection options for production
   const mongoOptions = {
     maxPoolSize: 10,
     serverSelectionTimeoutMS: 5000,
     socketTimeoutMS: 45000,
     bufferMaxEntries: 0,
     useNewUrlParser: true,
     useUnifiedTopology: true,
   };
   ```

### Monitoring & Analytics

#### Error Tracking with Sentry
```bash
# Install Sentry
npm install @sentry/nextjs

# Configure Sentry
# sentry.client.config.js
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

#### Performance Monitoring
```javascript
// lib/analytics.ts
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
    // Vercel Analytics
    if (window.va) {
      window.va.track(eventName, properties);
    }
    
    // Custom analytics
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: eventName, properties }),
    });
  }
};
```

### Production Checklist

- [ ] **Environment Variables**: All production environment variables configured
- [ ] **Database**: MongoDB Atlas production cluster configured and secured
- [ ] **Authentication**: Clerk production keys and webhook configured
- [ ] **API Keys**: All third-party API keys updated for production
- [ ] **Domain**: Custom domain configured with SSL
- [ ] **Analytics**: Monitoring and analytics tools configured
- [ ] **Error Tracking**: Error reporting service (Sentry) configured
- [ ] **Performance**: Image optimization and caching configured
- [ ] **Security**: Security headers and HTTPS enforced
- [ ] **Testing**: All tests passing in production environment
- [ ] **Backup**: Database backup strategy implemented
- [ ] **Monitoring**: Uptime monitoring configured
- [ ] **Documentation**: Deployment documentation updated

## ⚡ Performance Optimizations

### Frontend Optimizations

#### Code Splitting & Lazy Loading
```typescript
// Lazy load components
import dynamic from 'next/dynamic';

const RecipeAnalytics = dynamic(
  () => import('@/components/dashboard/recipe-analytics'),
  { 
    loading: () => <div>Loading analytics...</div>,
    ssr: false 
  }
);

const MealPlanCalendar = dynamic(
  () => import('@/components/meal-plan/calendar'),
  { loading: () => <CalendarSkeleton /> }
);
```

#### Image Optimization
```typescript
// next.config.js
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'img.clerk.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

// Component usage
import Image from 'next/image';

<Image
  src={recipe.imageUrl}
  alt={recipe.title}
  width={300}
  height={200}
  className="object-cover rounded-lg"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
  priority={index < 4} // Prioritize first 4 images
/>
```

#### Bundle Optimization
```javascript
// Bundle analyzer
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // Reduce bundle size
  experimental: {
    optimizeCss: true,
    swcMinify: true,
  },
  
  // Tree shaking
  sideEffects: false,
  
  // Compression
  compress: true,
});
```

### Backend Optimizations

#### Database Query Optimization
```typescript
// Efficient aggregation pipelines
const getRecipesWithStats = async (filters: RecipeFilters) => {
  return await recipes.aggregate([
    { $match: filters },
    {
      $lookup: {
        from: 'recipe_ratings',
        localField: '_id',
        foreignField: 'recipeId',
        as: 'ratings'
      }
    },
    {
      $addFields: {
        averageRating: { $avg: '$ratings.rating' },
        ratingCount: { $size: '$ratings' }
      }
    },
    { $sort: { averageRating: -1, createdAt: -1 } },
    { $limit: 20 },
    { $project: { ratings: 0 } } // Exclude heavy fields
  ]).toArray();
};

// Index optimization
await recipes.createIndex({ cuisine: 1, difficulty: 1, createdAt: -1 });
await recipes.createIndex({ 'ingredients.name': 'text', title: 'text', description: 'text' });
```

#### Caching Strategy
```typescript
// Redis caching for frequently accessed data
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

export const getCachedRecipes = async (cacheKey: string, queryFn: () => Promise<any>) => {
  // Try to get from cache first
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // If not cached, execute query
  const result = await queryFn();
  
  // Cache for 15 minutes
  await redis.setex(cacheKey, 900, JSON.stringify(result));
  
  return result;
};

// API route caching
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cacheKey = `recipes:${searchParams.toString()}`;
  
  const recipes = await getCachedRecipes(cacheKey, () => 
    getRecipes(Object.fromEntries(searchParams))
  );
  
  return Response.json(recipes, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
    },
  });
}
```

#### API Response Optimization
```typescript
// Implement pagination and field selection
export const getRecipes = async (params: {
  page?: number;
  limit?: number;
  fields?: string;
  [key: string]: any;
}) => {
  const { page = 1, limit = 12, fields, ...filters } = params;
  const skip = (page - 1) * limit;
  
  // Select only requested fields
  const projection = fields 
    ? fields.split(',').reduce((acc, field) => ({ ...acc, [field]: 1 }), {})
    : {};
  
  const [recipes, total] = await Promise.all([
    db.collection('recipes')
      .find(filters, { projection })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .toArray(),
    db.collection('recipes').countDocuments(filters)
  ]);
  
  return {
    recipes,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalRecipes: total,
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  };
};
```

### Performance Monitoring

#### Web Vitals Tracking
```typescript
// lib/web-vitals.ts
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric: any) {
  // Send to your analytics service
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
}

// Measure all Web Vitals
getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

#### Performance Budget
```javascript
// next.config.js
const nextConfig = {
  // Bundle size limits
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback.fs = false;
      
      // Bundle size warnings
      config.performance = {
        maxAssetSize: 250000,
        maxEntrypointSize: 250000,
        hints: 'warning',
      };
    }
    return config;
  },
};
```

## 🔐 Security Features

### Authentication & Authorization
- **Clerk Integration**: Enterprise-grade authentication with multi-factor authentication
- **JWT Tokens**: Secure token-based authentication with automatic refresh
- **Route Protection**: Middleware-based route protection for authenticated pages
- **Role-Based Access**: User roles and permissions system

### Data Protection
- **Input Validation**: Zod schema validation for all inputs
- **SQL Injection Prevention**: MongoDB parameterized queries
- **XSS Protection**: Content Security Policy and input sanitization
- **CSRF Protection**: Built-in Next.js CSRF protection

### Security Headers
```typescript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-eval' 'unsafe-inline';",
          },
        ],
      },
    ];
  },
};
```

## 🤝 Contributing

### Development Workflow

1. **Fork the Repository**
   ```bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/yourusername/smart-recipe-generator.git
   cd smart-recipe-generator
   
   # Add upstream remote
   git remote add upstream https://github.com/originalowner/smart-recipe-generator.git
   ```

2. **Create Feature Branch**
   ```bash
   # Create and switch to feature branch
   git checkout -b feature/amazing-new-feature
   
   # Make your changes
   # ...
   
   # Commit changes
   git add .
   git commit -m "feat: add amazing new feature"
   ```

3. **Submit Pull Request**
   ```bash
   # Push to your fork
   git push origin feature/amazing-new-feature
   
   # Create pull request on GitHub
   ```

### Code Standards

#### Commit Message Convention
```bash
# Format: type(scope): description

feat(auth): add social login integration
fix(api): resolve ingredient recognition timeout
docs(readme): update installation instructions
style(ui): improve recipe card responsiveness
refactor(db): optimize query performance
test(api): add unit tests for recipe endpoints
chore(deps): update dependencies
```

#### Code Style Guidelines

```typescript
// TypeScript best practices
interface RecipeProps {
  recipe: Recipe;
  onSave?: (recipeId: string) => void;
  className?: string;
}

// Component structure
export const RecipeCard: React.FC<RecipeProps> = ({ 
  recipe, 
  onSave, 
  className = '' 
}) => {
  // Hooks at the top
  const [isSaved, setIsSaved] = useState(false);
  const { user } = useAuth();
  
  // Event handlers
  const handleSave = useCallback(() => {
    if (onSave) {
      onSave(recipe._id);
      setIsSaved(true);
    }
  }, [onSave, recipe._id]);
  
  // Early returns
  if (!recipe) {
    return <div>Recipe not found</div>;
  }
  
  // Main component render
  return (
    <div className={`recipe-card ${className}`}>
      {/* Component JSX */}
    </div>
  );
};
```

#### ESLint Configuration
```json
{
  "extends": [
    "next/core-web-vitals",
    "@typescript-eslint/recommended"
  ],
  "rules": {
    "prefer-const": "error",
    "no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "react-hooks/exhaustive-deps": "error"
  }
}
```

### Contributing Guidelines

1. **Code Quality**
   - Write TypeScript with proper typing
   - Follow React best practices
   - Include unit tests for new features
   - Maintain 80%+ test coverage

2. **Documentation**
   - Update README for new features
   - Add JSDoc comments for functions
   - Include API documentation updates
   - Write clear commit messages

3. **Performance**
   - Optimize images and assets
   - Minimize bundle size impact
   - Consider mobile performance
   - Test on various devices

4. **Accessibility**
   - Follow WCAG 2.1 guidelines
   - Include proper ARIA labels
   - Ensure keyboard navigation
   - Test with screen readers

## 📚 Additional Resources

### Learning Resources

#### Next.js & React
- [Next.js Documentation](https://nextjs.org/docs) - Comprehensive Next.js guide
- [React Documentation](https://react.dev/learn) - Official React learning resources
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript fundamentals
- [React Hook Form](https://react-hook-form.com/) - Form handling best practices

#### Backend & Database
- [MongoDB University](https://university.mongodb.com/) - Free MongoDB courses
- [Google AI Documentation](https://ai.google.dev/docs) - Gemini API guides
- [Clerk Documentation](https://docs.clerk.dev/) - Authentication best practices

#### UI/UX Design
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Utility-first CSS framework
- [Shadcn/ui Components](https://ui.shadcn.com/) - Professional React components
- [Figma Design System](https://www.figma.com/community/file/your-design-system) - Design resources

### Community & Support

#### GitHub Resources
- [Issues](https://github.com/yourusername/smart-recipe-generator/issues) - Bug reports and feature requests
- [Discussions](https://github.com/yourusername/smart-recipe-generator/discussions) - Community discussions
- [Wiki](https://github.com/yourusername/smart-recipe-generator/wiki) - Additional documentation

#### Developer Community
- [Discord Server](https://discord.gg/your-server) - Real-time developer chat
- [Stack Overflow](https://stackoverflow.com/questions/tagged/smart-recipe-generator) - Technical questions
- [Reddit Community](https://reddit.com/r/webdev) - Web development discussions

### Tools & Extensions

#### Development Tools
- **VS Code Extensions**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Importer
  - Auto Rename Tag
  - Bracket Pair Colorizer

- **Browser Extensions**:
  - React Developer Tools
  - Redux DevTools (if using Redux)
  - Web Vitals Extension
  - Lighthouse

#### Deployment & Monitoring
- [Vercel CLI](https://vercel.com/cli) - Deployment tool
- [Sentry](https://sentry.io/) - Error monitoring
- [LogRocket](https://logrocket.com/) - User session recording
- [Hotjar](https://www.hotjar.com/) - User behavior analytics

## 📞 Support & Contact

### Getting Help

#### Technical Support
- **GitHub Issues**: [Create an issue](https://github.com/AKSHAT-ARORA03/smart-recipe-generator/issues/new) for bugs or feature requests
- **Documentation**: Check our comprehensive [documentation](https://github.com/AKSHAT-ARORA03/smart-recipe-generator/wiki)
- **FAQ**: Browse [frequently asked questions](https://github.com/AKSHAT-ARORA03/smart-recipe-generator/wiki/FAQ)

#### Community Support
- **Discord Community**: Join our [Discord server](https://discord.gg/your-server) for real-time help
- **GitHub Discussions**: Participate in [community discussions](https://github.com/AKSHAT-ARORA03/smart-recipe-generator/discussions)
- **Stack Overflow**: Ask questions with the tag `smart-recipe-generator`

#### Commercial Support
For enterprise support, custom development, or consulting services:
- **Email**: akshatarora1299@gmail.com
- **Website**: [https://smart-recipe-generator-one-bice.vercel.app/](https://smart-recipe-generator-one-bice.vercel.app/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Smart Recipe Generator Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

We're grateful to the amazing open source community and these fantastic tools and services:

### Core Technologies
- **[Next.js Team](https://nextjs.org/)** - The React framework for production
- **[React Team](https://react.dev/)** - A JavaScript library for building user interfaces
- **[Vercel](https://vercel.com/)** - The frontend cloud platform
- **[TypeScript Team](https://typescriptlang.org/)** - JavaScript that scales

### UI & Design
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework
- **[Shadcn](https://ui.shadcn.com/)** - Beautifully designed components
- **[Radix UI](https://radix-ui.com/)** - Low-level UI primitives
- **[Lucide Icons](https://lucide.dev/)** - Beautiful & consistent icons

### Backend & Data
- **[MongoDB](https://mongodb.com/)** - The developer data platform
- **[Google AI](https://ai.google.dev/)** - Gemini API for AI capabilities
- **[Clerk](https://clerk.com/)** - The complete user management platform

### Development Tools
- **[ESLint](https://eslint.org/)** - Find and fix problems in JavaScript code
- **[Prettier](https://prettier.io/)** - Code formatter
- **[Jest](https://jestjs.io/)** - JavaScript testing framework
- **[Playwright](https://playwright.dev/)** - End-to-end testing

### Content & APIs
- **[Unsplash](https://unsplash.com/)** - Beautiful, free photography
- **[OpenFoodFacts](https://world.openfoodfacts.org/)** - Open food database
- **Recipe Contributors** - Community members who shared their recipes

### Special Thanks
- **Beta Testers** - Early users who provided valuable feedback
- **Open Source Contributors** - Developers who contributed code, documentation, and ideas
- **Design Inspiration** - Dribbble and Behance designers who inspired our UI/UX

---

<div align="center">

**[⬆ Back to top](#-smart-recipe-generator)**

[![Made with ❤️ by developers](https://img.shields.io/badge/Made%20with%20❤️%20by-developers-red)](https://github.com/AKSHAT-ARORA03/Smart-Recipe-Generator)
[![Powered by AI](https://img.shields.io/badge/Powered%20by-AI-blue)](https://ai.google.dev/)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-000000)](https://nextjs.org/)

*"Cooking is an art, but with AI, everyone can be an artist."*

![GitHub stars](https://img.shields.io/github/stars/yourusername/smart-recipe-generator?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/smart-recipe-generator?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/smart-recipe-generator?style=social)

</div>
