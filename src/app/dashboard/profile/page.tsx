'use client';

import { useEffect, useState } from 'react';
import { DashboardNav } from '@/components/navigation/dashboard-nav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

interface UserPreferences {
  dietaryRestrictions: string[];
  favoriteCuisines: string[];
  cookingSkillLevel: string;
  maxCookingTime: number;
  defaultServings: number;
  allergies: string[];
  nutritionGoals: {
    dailyCalories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export default function ProfilePage() {
  const { user } = useUser();
  const [preferences, setPreferences] = useState<UserPreferences>({
    dietaryRestrictions: [],
    favoriteCuisines: [],
    cookingSkillLevel: 'intermediate',
    maxCookingTime: 60,
    defaultServings: 4,
    allergies: [],
    nutritionGoals: {
      dailyCalories: 2000,
      protein: 150,
      carbs: 250,
      fat: 65,
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Pescatarian', 'Keto', 'Paleo', 
    'Mediterranean', 'Low Carb', 'Low Fat', 'Gluten Free', 'Dairy Free'
  ];

  const cuisineOptions = [
    'Italian', 'Mexican', 'Asian', 'Indian', 'Mediterranean', 
    'American', 'French', 'Thai', 'Japanese', 'Chinese'
  ];

  const allergyOptions = [
    'Nuts', 'Dairy', 'Eggs', 'Soy', 'Gluten', 'Shellfish', 'Fish', 'Sesame'
  ];

  useEffect(() => {
    // Load user preferences (mock data for demo)
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const handlePreferenceToggle = (category: keyof Pick<UserPreferences, 'dietaryRestrictions' | 'favoriteCuisines' | 'allergies'>, value: string) => {
    setPreferences(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardNav />
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Profile & Preferences
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Customize your recipe recommendations and dietary preferences
              </p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">
                <Icons.arrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>

          {/* User Info */}
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your basic account details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                {user?.imageUrl && (
                  <img
                    src={user.imageUrl}
                    alt="Profile"
                    className="h-16 w-16 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {user?.firstName && user?.lastName 
                      ? `${user.firstName} ${user.lastName}` 
                      : user?.username || 'User'}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {user?.emailAddresses[0]?.emailAddress}
                  </p>
                  <Badge variant="outline" className="mt-1">
                    Member since {new Date(user?.createdAt || '').toLocaleDateString()}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dietary Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle>Dietary Restrictions</CardTitle>
              <CardDescription>Select your dietary preferences and restrictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {dietaryOptions.map(option => (
                  <Button
                    key={option}
                    variant={preferences.dietaryRestrictions.includes(option) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePreferenceToggle('dietaryRestrictions', option)}
                    className="justify-start"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Favorite Cuisines */}
          <Card>
            <CardHeader>
              <CardTitle>Favorite Cuisines</CardTitle>
              <CardDescription>Choose your preferred cooking styles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {cuisineOptions.map(option => (
                  <Button
                    key={option}
                    variant={preferences.favoriteCuisines.includes(option) ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePreferenceToggle('favoriteCuisines', option)}
                    className="justify-start"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Allergies */}
          <Card>
            <CardHeader>
              <CardTitle>Allergies & Food Sensitivities</CardTitle>
              <CardDescription>Important for safe recipe recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {allergyOptions.map(option => (
                  <Button
                    key={option}
                    variant={preferences.allergies.includes(option) ? "destructive" : "outline"}
                    size="sm"
                    onClick={() => handlePreferenceToggle('allergies', option)}
                    className="justify-start"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cooking Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cooking Preferences</CardTitle>
                <CardDescription>Set your cooking skill and time preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Cooking Skill Level</label>
                  <select
                    value={preferences.cookingSkillLevel}
                    onChange={(e) => setPreferences(prev => ({ ...prev, cookingSkillLevel: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Max Cooking Time: {preferences.maxCookingTime} minutes
                  </label>
                  <input
                    type="range"
                    min="15"
                    max="180"
                    step="15"
                    value={preferences.maxCookingTime}
                    onChange={(e) => setPreferences(prev => ({ ...prev, maxCookingTime: Number(e.target.value) }))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Default Servings</label>
                  <Input
                    type="number"
                    min="1"
                    max="12"
                    value={preferences.defaultServings}
                    onChange={(e) => setPreferences(prev => ({ ...prev, defaultServings: Number(e.target.value) }))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Nutrition Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Nutrition Goals</CardTitle>
                <CardDescription>Set your daily nutrition targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Daily Calories</label>
                  <Input
                    type="number"
                    value={preferences.nutritionGoals.dailyCalories}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      nutritionGoals: { ...prev.nutritionGoals, dailyCalories: Number(e.target.value) }
                    }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Protein (g)</label>
                  <Input
                    type="number"
                    value={preferences.nutritionGoals.protein}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      nutritionGoals: { ...prev.nutritionGoals, protein: Number(e.target.value) }
                    }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Carbs (g)</label>
                  <Input
                    type="number"
                    value={preferences.nutritionGoals.carbs}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      nutritionGoals: { ...prev.nutritionGoals, carbs: Number(e.target.value) }
                    }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Fat (g)</label>
                  <Input
                    type="number"
                    value={preferences.nutritionGoals.fat}
                    onChange={(e) => setPreferences(prev => ({
                      ...prev,
                      nutritionGoals: { ...prev.nutritionGoals, fat: Number(e.target.value) }
                    }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Save Button */}
          <Card>
            <CardContent className="text-center py-6">
              <Button 
                onClick={handleSave} 
                disabled={saving}
                className="min-w-32"
              >
                {saving ? (
                  <>
                    <Icons.spinner className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <Icons.heart className="h-4 w-4 mr-2" />
                    Saved!
                  </>
                ) : (
                  'Save Preferences'
                )}
              </Button>
              {saved && (
                <p className="text-green-600 dark:text-green-400 text-sm mt-2">
                  Your preferences have been saved successfully!
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}