import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { Webhook } from 'svix'
import { getDatabase } from '@/lib/db'

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET || ''

export async function POST(req: NextRequest) {
  // Skip webhook verification if no secret is configured (development mode)
  if (!webhookSecret) {
    console.log('Clerk webhook received but no secret configured, processing anyway...')
  }

  const body = await req.text()
  let evt: any

  if (webhookSecret) {
    const headerPayload = await headers()
    const svixId = headerPayload.get('svix-id')
    const svixTimestamp = headerPayload.get('svix-timestamp')
    const svixSignature = headerPayload.get('svix-signature')

    if (!svixId || !svixTimestamp || !svixSignature) {
      return NextResponse.json({ error: 'Missing svix headers' }, { status: 400 })
    }

    const wh = new Webhook(webhookSecret)

    try {
      evt = wh.verify(body, {
        'svix-id': svixId,
        'svix-timestamp': svixTimestamp,
        'svix-signature': svixSignature,
      })
    } catch (err) {
      console.error('Error verifying webhook:', err)
      return NextResponse.json({ error: 'Error verifying webhook' }, { status: 400 })
    }
  } else {
    // Parse the body directly in development
    try {
      evt = JSON.parse(body)
    } catch (err) {
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
    }
  }

  const eventType = evt.type
  
  try {
    const db = await getDatabase()

    if (eventType === 'user.created') {
      const { id, email_addresses, first_name, last_name, image_url } = evt.data
      
      const email = email_addresses[0]?.email_address || ''
      
      // Check if user already exists
      const existingUser = await db.getUserByEmail(email)
      if (!existingUser) {
        // Create user in our database
        await db.createUser({
          email,
          name: first_name && last_name 
            ? `${first_name} ${last_name}` 
            : first_name || last_name || 'User',
          image: image_url,
          dietaryPreferences: [],
          allergies: [],
          skillLevel: 'beginner',
          favoriteRecipes: [],
        })
        console.log(`Created user in database: ${email}`)
      }
    }
  } catch (error) {
    console.error('Database error in webhook:', error)
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }

  return NextResponse.json({ message: 'Webhook processed successfully' })
}