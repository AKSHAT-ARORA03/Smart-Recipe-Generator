// Clerk authentication utilities
import { currentUser } from '@clerk/nextjs/server'
import { UserSession } from '@/types/user'

// Helper function to get current authenticated user
export async function getServerUser(): Promise<UserSession | null> {
  const clerkUser = await currentUser()
  
  if (!clerkUser) return null
  
  return {
    id: clerkUser.id,
    email: clerkUser.emailAddresses[0]?.emailAddress || '',
    name: clerkUser.firstName && clerkUser.lastName 
      ? `${clerkUser.firstName} ${clerkUser.lastName}` 
      : clerkUser.firstName || clerkUser.lastName || clerkUser.username || 'User',
    image: clerkUser.imageUrl || undefined,
  }
}

// Check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  const user = await currentUser()
  return !!user
}

// Get user ID from Clerk
export async function getUserId(): Promise<string | null> {
  const user = await currentUser()
  return user?.id || null
}