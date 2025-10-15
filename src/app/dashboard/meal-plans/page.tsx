'use client';

import { useEffect, useState } from 'react';
import { DashboardNav } from '@/components/navigation/dashboard-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

interface MealPlan {
  id: string;
  day: string;
  date: string;
  meals: {
    breakfast?: { name: string; time: string; calories: number };
    lunch?: { name: string; time: string; calories: number };
    dinner?: { name: string; time: string; calories: number };
    snacks?: { name: string; time: string; calories: number }[];
  };
  totalCalories: number;
}

export default function MealPlansPage() {
  const { user } = useUser();
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(0);

  useEffect(() => {
    // Generate sample meal plans for demo
    generateSampleMealPlans();
  }, []);

  const generateSampleMealPlans = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const today = new Date();
    
    const sampleMeals = [
      { name: 'Avocado Toast with Eggs', calories: 350 },
      { name: 'Greek Yogurt with Berries', calories: 200 },
      { name: 'Oatmeal with Banana', calories: 280 },
      { name: 'Grilled Chicken Salad', calories: 450 },
      { name: 'Quinoa Buddha Bowl', calories: 520 },
      { name: 'Turkey Sandwich', calories: 380 },
      { name: 'Salmon with Vegetables', calories: 600 },
      { name: 'Pasta Primavera', calories: 550 },
      { name: 'Chicken Stir Fry', calories: 480 },
    ];

    const plans: MealPlan[] = days.map((day, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() + index - today.getDay() + 1);
      
      const breakfast = sampleMeals[Math.floor(Math.random() * 3)];
      const lunch = sampleMeals[3 + Math.floor(Math.random() * 3)];
      const dinner = sampleMeals[6 + Math.floor(Math.random() * 3)];
      
      return {
        id: `plan-${index}`,
        day,
        date: date.toLocaleDateString(),
        meals: {
          breakfast: { ...breakfast, time: '8:00 AM' },
          lunch: { ...lunch, time: '12:30 PM' },
          dinner: { ...dinner, time: '7:00 PM' },
          snacks: [
            { name: 'Apple with Almonds', time: '3:00 PM', calories: 150 },
          ],
        },
        totalCalories: breakfast.calories + lunch.calories + dinner.calories + 150,
      };
    });

    setMealPlans(plans);
    setLoading(false);
  };

  const weeklyCalories = mealPlans.reduce((total, plan) => total + plan.totalCalories, 0);
  const averageDailyCalories = Math.round(weeklyCalories / 7);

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
      
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Meal Planning
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Plan your weekly meals and track nutrition
              </p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">
                <Icons.arrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>

          {/* Weekly Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Calories</CardTitle>
                <CardDescription>Total calories for this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-500">
                  {weeklyCalories.toLocaleString()}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Daily Average</CardTitle>
                <CardDescription>Average calories per day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-500">
                  {averageDailyCalories.toLocaleString()}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Meal Status</CardTitle>
                <CardDescription>Planned meals this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">
                  {mealPlans.length * 3}/21
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">meals planned</p>
              </CardContent>
            </Card>
          </div>

          {/* Meal Plan Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {mealPlans.map((plan) => (
              <Card key={plan.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{plan.day}</CardTitle>
                    <Badge variant="outline">{plan.date}</Badge>
                  </div>
                  <CardDescription>
                    {plan.totalCalories} calories planned
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Breakfast */}
                  {plan.meals.breakfast && (
                    <div className="border-l-4 border-yellow-400 pl-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-yellow-700 dark:text-yellow-400">Breakfast</h4>
                        <span className="text-sm text-gray-500">{plan.meals.breakfast.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{plan.meals.breakfast.name}</p>
                      <p className="text-xs text-gray-500">{plan.meals.breakfast.calories} cal</p>
                    </div>
                  )}

                  {/* Lunch */}
                  {plan.meals.lunch && (
                    <div className="border-l-4 border-green-400 pl-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-green-700 dark:text-green-400">Lunch</h4>
                        <span className="text-sm text-gray-500">{plan.meals.lunch.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{plan.meals.lunch.name}</p>
                      <p className="text-xs text-gray-500">{plan.meals.lunch.calories} cal</p>
                    </div>
                  )}

                  {/* Dinner */}
                  {plan.meals.dinner && (
                    <div className="border-l-4 border-blue-400 pl-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-blue-700 dark:text-blue-400">Dinner</h4>
                        <span className="text-sm text-gray-500">{plan.meals.dinner.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{plan.meals.dinner.name}</p>
                      <p className="text-xs text-gray-500">{plan.meals.dinner.calories} cal</p>
                    </div>
                  )}

                  {/* Snacks */}
                  {plan.meals.snacks && plan.meals.snacks.length > 0 && (
                    <div className="border-l-4 border-purple-400 pl-4">
                      <h4 className="font-medium text-purple-700 dark:text-purple-400">Snacks</h4>
                      {plan.meals.snacks.map((snack, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <p className="text-sm text-gray-600 dark:text-gray-400">{snack.name}</p>
                          <div className="text-right">
                            <p className="text-sm text-gray-500">{snack.time}</p>
                            <p className="text-xs text-gray-500">{snack.calories} cal</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Total</span>
                      <span className="font-bold text-orange-500">{plan.totalCalories} cal</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <Card>
            <CardContent className="text-center py-8">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Customize Your Meal Plan
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Button>
                  <Icons.plus className="h-4 w-4 mr-2" />
                  Add Custom Meal
                </Button>
                <Button variant="outline">
                  <Icons.utensils className="h-4 w-4 mr-2" />
                  Generate from Recipes
                </Button>
                <Button variant="outline">
                  <Icons.heart className="h-4 w-4 mr-2" />
                  Save Plan Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}