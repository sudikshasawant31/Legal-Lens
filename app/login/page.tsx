"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (isLogin) {
        // ---- Login ----
        if (email && password) {
          localStorage.setItem(
            "legalLensUser",
            JSON.stringify({
              email,
              name: email.split("@")[0],
              loginTime: new Date().toISOString(),
            }),
          )
          setSuccess("Login successful! Redirecting...")
          setTimeout(() => router.push("/"), 1000)
        } else {
          throw new Error("Please enter email & password")
        }
      } else {
        // ---- Signup ----
        if (!name || !email || !password || !confirmPassword) {
          throw new Error("All fields are required")
        }
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match")
        }

        localStorage.setItem(
          "legalLensUser",
          JSON.stringify({
            email,
            name,
            signupTime: new Date().toISOString(),
          }),
        )
        setSuccess("Signup successful! Redirecting...")
        setTimeout(() => router.push("/"), 1000)
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    const user = {
      email: "demo@gmail.com",
      name: "Demo User",
      provider: "google",
      loginTime: new Date().toISOString(),
    }
    localStorage.setItem("legalLensUser", JSON.stringify(user))
    setSuccess("Google login successful! Redirecting...")
    setTimeout(() => router.push("/"), 1000)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
      }}
    >
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            L
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Legal Lens</h1>
        </div>

        <h2 className="text-xl font-semibold text-center mb-2 text-gray-900">
          {isLogin ? "Welcome Back" : "Create Your Account"}
        </h2>
        <p className="text-center text-gray-600 mb-6">
          {isLogin ? "Sign in to access your legal documents" : "Fill in your details to get started"}
        </p>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        {success && <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-4 text-sm">{success}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-900" htmlFor="name">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:border-blue-600"
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-900" htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:border-blue-600"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-900" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:border-blue-600"
              placeholder="Enter your password"
              required
            />
          </div>

          {!isLogin && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-900" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:border-blue-600"
                placeholder="Confirm your password"
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full p-3 bg-blue-600 text-white rounded-lg text-base font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            {isLoading && (
              <div className="w-4 h-4 border-2 border-transparent border-t-white rounded-full animate-spin" />
            )}
            <span>{isLogin ? (isLoading ? "Signing in..." : "Sign In") : isLoading ? "Creating..." : "Sign Up"}</span>
          </button>
        </form>

        {/* Divider */}
        <div className="text-center my-6 relative text-gray-600">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <span className="bg-white px-4">or</span>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full p-3 bg-white border border-gray-300 rounded-lg text-base hover:bg-gray-50 flex items-center justify-center gap-2"
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path
              fill="#4285F4"
              d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"
            />
            <path
              fill="#34A853"
              d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.04a4.8 4.8 0 0 1-7.18-2.53H1.83v2.07A8 8 0 0 0 8.98 17z"
            />
            <path fill="#FBBC05" d="M4.5 10.49a4.8 4.8 0 0 1 0-3.07V5.35H1.83a8 8 0 0 0 0 7.28l2.67-2.14z" />
            <path
              fill="#EA4335"
              d="M8.98 4.72c1.16 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.35L4.5 7.42a4.77 4.77 0 0 1 4.48-2.7z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Toggle */}
        <div className="text-center mt-6 text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 font-medium hover:underline"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  )
}
