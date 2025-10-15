'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/ui/icons';
import Link from 'next/link';

export function QuickActions() {
  const actions = [
    {
      title: 'Browse Recipes',
      description: 'Explore our recipe collection',
      icon: Icons.search,
      href: '/dashboard/recipes',
      color: 'bg-blue-500',
    },
    {
      title: 'Meal Planning',
      description: 'Plan your weekly meals',
      icon: Icons.clock,
      href: '/dashboard/meal-plans',
      color: 'bg-green-500',
    },
    {
      title: 'Favorites',
      description: 'View saved recipes',
      icon: Icons.heart,
      href: '/dashboard/recipes?filter=favorites',
      color: 'bg-red-500',
    },
    {
      title: 'Profile',
      description: 'Update preferences',
      icon: Icons.users,
      href: '/dashboard/profile',
      color: 'bg-purple-500',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Jump to your most used features
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Link key={action.title} href={action.href}>
            <Button
              variant="ghost"
              className="w-full justify-start h-auto p-4 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <div className={`${action.color} p-2 rounded-lg mr-4`}>
                <action.icon className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium">{action.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {action.description}
                </p>
              </div>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}