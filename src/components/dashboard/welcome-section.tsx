'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icons } from '@/components/ui/icons';

interface WelcomeSectionProps {
  user: any;
}

export function WelcomeSection({ user }: WelcomeSectionProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {getGreeting()}, {user?.name?.split(' ')[0] || 'Chef'}! 👨‍🍳
        </h1>
        <p className="text-lg text-orange-100 mb-6">
          Ready to turn your ingredients into delicious recipes? Upload a photo or browse your collection.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Icons.upload className="h-8 w-8 text-orange-200" />
              <div>
                <p className="font-semibold">Smart Recognition</p>
                <p className="text-sm text-orange-100">AI identifies ingredients</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Icons.chef className="h-8 w-8 text-orange-200" />
              <div>
                <p className="font-semibold">Recipe Generation</p>
                <p className="text-sm text-orange-100">Multiple variations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Icons.heart className="h-8 w-8 text-orange-200" />
              <div>
                <p className="font-semibold">Save Favorites</p>
                <p className="text-sm text-orange-100">Build your collection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}