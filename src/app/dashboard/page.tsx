'use client';

import { useAuth, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { DashboardNav } from '@/components/navigation/dashboard-nav';
import { IngredientImageUpload } from '@/components/recipe/ingredient-image-upload';
import { RecentRecipes } from '@/components/recipe/recent-recipes';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { WelcomeSection } from '@/components/dashboard/welcome-section';

export default function DashboardPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return; // Still loading
    if (!isSignedIn) router.push('/sign-in'); // Not signed in
  }, [isSignedIn, isLoaded, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!isSignedIn) {
    return null; // Will redirect to sign-in
  }

  // Transform Clerk user to match expected format
  const userForWelcome = {
    name: user?.firstName && user?.lastName 
      ? `${user.firstName} ${user.lastName}` 
      : user?.firstName || user?.lastName || user?.username || 'User',
    email: user?.emailAddresses[0]?.emailAddress || '',
    image: user?.imageUrl || null
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <WelcomeSection user={userForWelcome} />
          
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Recipe Generation */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Create Recipe from Image
                </h2>
                <IngredientImageUpload />
              </div>
              
              <RecentRecipes />
            </div>
            
            {/* Right Column - Quick Actions */}
            <div className="space-y-6">
              <QuickActions />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}