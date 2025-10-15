import { ClerkProvider } from '@clerk/nextjs'
import { currentUser } from '@clerk/nextjs/server'

// Export the ClerkProvider for use in layout
export { ClerkProvider }

// Helper function to get current user
export async function getCurrentUser() {
  return await currentUser()
}

// Types for Clerk user data
export interface ClerkUser {
  id: string
  emailAddresses: { emailAddress: string }[]
  firstName?: string | null
  lastName?: string | null
  imageUrl?: string
  username?: string | null
}

// Transform Clerk user to our User type
export function transformClerkUser(clerkUser: any) {
  if (!clerkUser) return null
  
  return {
    id: clerkUser.id,
    email: clerkUser.emailAddresses[0]?.emailAddress || '',
    name: clerkUser.firstName && clerkUser.lastName 
      ? `${clerkUser.firstName} ${clerkUser.lastName}` 
      : clerkUser.firstName || clerkUser.lastName || clerkUser.username || 'User',
    image: clerkUser.imageUrl || null,
    createdAt: new Date(clerkUser.createdAt),
    updatedAt: new Date(clerkUser.updatedAt || clerkUser.createdAt)
  }
}