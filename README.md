# Smart Recipe Generator

A comprehensive AI-powered recipe generation application built with Next.js 15, TypeScript, and modern web technologies. Transform your ingredients into delicious recipes with intelligent suggestions, meal planning, and nutritional analysis.

## 🌟 Features

### Core Functionality
- **AI Ingredient Recognition**: Upload photos to identify ingredients using Google Gemini Vision API
- **Smart Recipe Generation**: Generate multiple recipe variations from detected ingredients
- **User Authentication**: Secure login and registration with Clerk Authentication
- **Recipe Management**: Save, rate, and organize your favorite recipes
- **Meal Planning**: Plan your weekly meals with AI assistance
- **Nutritional Analysis**: Comprehensive nutrition facts for all recipes
- **Dietary Restrictions**: Support for vegetarian, vegan, gluten-free, keto, and more

### Advanced Features
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Mobile-First Design**: Responsive design that works perfectly on all devices
- **Real-time Search**: Advanced search and filtering capabilities
- **Recipe Collections**: Curated recipe collections and themes
- **Beautiful Images**: Real food photography from Unsplash
- **Offline Support**: PWA functionality for offline access

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes with MongoDB Atlas
- **Authentication**: Clerk Authentication with webhook integration
- **AI/ML**: Google Gemini API for image analysis and recipe generation
- **Database**: MongoDB Atlas with optimized schemas
- **UI Components**: Shadcn/ui components for professional design
- **Styling**: Tailwind CSS with custom design system
- **Images**: Unsplash API for beautiful food photography
- **Deployment**: Vercel (frontend) with MongoDB Atlas (database)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB Atlas account
- Google Cloud Platform account (for OAuth and Gemini API)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd smart-recipe-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Fill in your environment variables:
   ```env
   # MongoDB Configuration
   MONGODB_URI=your_mongodb_atlas_connection_string_here

   # Google Gemini AI Configuration
   GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here

   # Clerk Authentication Configuration
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   CLERK_SECRET_KEY=your_clerk_secret_key_here
   CLERK_WEBHOOK_SECRET=your_clerk_webhook_secret_here

   # Clerk URL Configuration (Optional - will use defaults if not set)
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

   # Application URL
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Clerk Authentication**
   - Go to [Clerk Dashboard](https://clerk.com)
   - Create a new application
   - Configure your application settings
   - Get your API keys from the dashboard
   - Set up webhooks for user synchronization

5. **Set up Google Gemini API**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add the key to your `.env.local` file

6. **Set up MongoDB Atlas**
   - Create a MongoDB Atlas account
   - Create a new cluster
   - Get your connection string
   - Add your IP address to the whitelist

7. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser.

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes group
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/                # Protected dashboard routes
│   │   ├── page.tsx             # Main dashboard
│   │   ├── recipes/             # Recipe management
│   │   ├── meal-plans/          # Meal planning
│   │   └── profile/             # User profile
│   ├── api/                     # API routes
│   │   ├── auth/                # NextAuth configuration
│   │   ├── recipes/             # Recipe CRUD operations
│   │   ├── ingredients/         # Ingredient recognition
│   │   └── nutrition/           # Nutritional data
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── components/                   # Reusable components
│   ├── ui/                      # Shadcn/ui components
│   ├── forms/                   # Form components
│   ├── recipe/                  # Recipe-specific components
│   ├── navigation/              # Navigation components
│   └── dashboard/               # Dashboard components
├── lib/                         # Utility libraries
│   ├── auth.ts                  # NextAuth configuration
│   ├── db.ts                    # MongoDB connection
│   ├── gemini.ts                # Gemini API client
│   ├── utils.ts                 # General utilities
│   └── validations.ts           # Zod schemas
├── types/                       # TypeScript type definitions
│   ├── recipe.ts                # Recipe-related types
│   ├── user.ts                  # User-related types
│   └── api.ts                   # API response types
└── hooks/                       # Custom React hooks
    ├── useAuth.ts               # Authentication hook
    ├── useRecipes.ts            # Recipe management hook
    └── useLocalStorage.ts       # Local storage hook
```

## 📊 Database Schema

### Users Collection
```typescript
interface User {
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
```

### Recipes Collection
```typescript
interface Recipe {
  _id: ObjectId;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  cookingTime: number;
  prepTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  cuisine: string;
  dietaryTags: string[];
  nutrition: NutritionInfo;
  ratings: Rating[];
  averageRating: number;
  createdBy: ObjectId;
  isAIGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🔧 API Endpoints

### Authentication
- `POST /api/clerk/webhook` - Clerk webhook for user synchronization

### Ingredients
- `POST /api/ingredients/analyze` - Analyze ingredient image

### Recipes
- `GET /api/recipes` - Get recipes with filters
- `POST /api/recipes/generate` - Generate recipes from ingredients
- `GET /api/recipes/[id]` - Get specific recipe
- `PUT /api/recipes/[id]` - Update recipe
- `DELETE /api/recipes/[id]` - Delete recipe

## 🎨 Design System

### Colors
- **Primary**: Orange (#f97316) - Food/cooking theme
- **Secondary**: Green (#22c55e) - Fresh ingredients
- **Accent**: Pink (#ec4899) - Creative cooking

### Typography
- **Font**: Inter (system fallback)
- **Scale**: Consistent heading hierarchy with proper font weights

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Consistent padding and hover effects
- **Forms**: Accessible form controls with validation
- **Badges**: Color-coded for dietary tags and difficulty

## 🧪 Testing

### Unit Testing
```bash
npm run test
```

### Integration Testing
```bash
npm run test:integration
```

### E2E Testing
```bash
npm run test:e2e
```

## 🚀 Deployment

### Vercel Deployment

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy**

```bash
npm run build
npm run start
```

### Environment Variables for Production
Make sure to set all environment variables in your Vercel dashboard:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `GOOGLE_GEMINI_API_KEY` - Your Google Gemini API key
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Your Clerk publishable key
- `CLERK_SECRET_KEY` - Your Clerk secret key
- `CLERK_WEBHOOK_SECRET` - Your Clerk webhook secret
- `NEXT_PUBLIC_APP_URL` - Your production domain

## 📈 Performance Optimizations

- **Image Optimization**: Next.js Image component with WebP support
- **Code Splitting**: Automatic code splitting with Next.js
- **Static Generation**: ISR for recipe pages
- **Caching**: API response caching with proper cache headers
- **Database**: Optimized MongoDB indexes

## 🔐 Security Features

- **Authentication**: Secure authentication with Clerk
- **Input Validation**: Zod schemas for all inputs
- **CSRF Protection**: Built-in CSRF protection
- **Rate Limiting**: API rate limiting for abuse prevention
- **Data Sanitization**: Proper data sanitization and validation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shadcn/ui](https://ui.shadcn.com/) - Re-usable components
- [Clerk](https://clerk.com/) - Authentication and user management
- [Google Gemini](https://deepmind.google/technologies/gemini/) - AI image analysis and text generation
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Cloud database
- [Unsplash](https://unsplash.com/) - Beautiful food photography
- [Vercel](https://vercel.com/) - Deployment platform

## 📞 Support

If you have any questions or need help with setup, please open an issue or contact the development team.

---

**Built with ❤️ for the cooking community**
