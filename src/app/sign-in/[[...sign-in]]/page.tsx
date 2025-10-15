import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-white to-orange-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sign in to your Smart Recipe Generator account
          </p>
        </div>
        <SignIn 
          appearance={{
            elements: {
              formButtonPrimary: 
                "bg-purple-600 hover:bg-purple-700 text-sm normal-case",
              card: "shadow-lg border border-gray-200 dark:border-gray-700",
              headerTitle: "text-xl font-semibold text-gray-900 dark:text-white",
              headerSubtitle: "text-sm text-gray-600 dark:text-gray-400",
            },
          }}
          routing="path"
          path="/sign-in"
          afterSignInUrl="/dashboard"
          signUpUrl="/sign-up"
        />
      </div>
    </div>
  )
}