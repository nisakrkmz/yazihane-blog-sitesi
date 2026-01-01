import React, { useState, FormEvent } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, Github, Chrome, ArrowRight, LogIn, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

// Components
import { Button } from '../components/shared/Button'
import { Input } from '../components/shared/Input'
import { Card } from '../components/shared/Card'

// Hooks
import { useAuth } from '../hooks/useAuth'

// Types
interface LoginFormData {
  email: string
  password: string
  rememberMe: boolean
}

export const LoginPage: React.FC = () => {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false
  })

  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Partial<LoginFormData>>({})

  // Get the intended destination or default to home
  const from = (location.state as any)?.from?.pathname || '/'

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginFormData> = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getDashboardPath = (role: 'user' | 'editor' | 'admin' | undefined): string => {
    switch (role) {
      case 'admin':
        return '/admin';
      case 'editor':
        return '/editor';
      case 'user':
        return '/';
      default:
        // Fallback for guests or undefined roles
        return '/';
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    // alert("Login process started"); // Debug

    if (!validateForm()) return

    try {
      const { user, message } = await login(formData.email, formData.password, formData.rememberMe)
      toast.success(message || 'Giriş başarılı')
      const dashboardPath = getDashboardPath(user.role)
      navigate(dashboardPath, { replace: true })
    } catch (error) {
      console.error("Login error:", error); // Debug
      const message = error instanceof Error ? error.message : 'Giriş başarısız'
      toast.error(message)
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    try {
      toast.success(`Logging in with ${provider}...`)
      // await socialLogin(provider)
      // navigate(from, { replace: true })
    } catch (error) {
      toast.error(`Failed to login with ${provider}`)
    }
  }

  const handleInputChange = (field: keyof LoginFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'rememberMe' ? e.target.checked : e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-lg">
        <Card className="backdrop-blur-sm bg-white/90 shadow-xl border-0 p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                <LogIn className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600 text-sm">
              Sign in to your account to continue your journey
            </p>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialLogin('google')}
              className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 hover:bg-gray-50 transition-colors duration-200"
            >
              <Chrome size={18} />
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSocialLogin('github')}
              className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 hover:bg-gray-50 transition-colors duration-200"
            >
              <Github size={18} />
              GitHub
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Or sign in with email</span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail size={16} className="text-gray-500" />
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleInputChange('email')}
                className={`transition-all duration-200 ${errors.email ? 'border-red-300 focus:border-red-500' : ''}`}
                disabled={loading}
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock size={16} className="text-gray-500" />
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange('password')}
                  className={`pr-10 transition-all duration-200 ${errors.password ? 'border-red-300 focus:border-red-500' : ''}`}
                  disabled={loading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange('rememberMe')}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all"
                    disabled={loading}
                  />
                </div>
                <label htmlFor="rememberMe" className="text-sm text-gray-700 cursor-pointer select-none">
                  Remember me
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium underline transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing In...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Sign In
                  <ArrowRight size={18} />
                </span>
              )}
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="text-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-semibold underline transition-colors"
              >
                Create one for free
              </Link>
            </p>
          </div>
        </Card>

        {/* Demo Credentials Card */}
        <Card className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-900 mb-2">
                Demo Credentials
              </h3>
              <div className="space-y-1 text-xs text-blue-700">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Email:</span>
                  <code className="bg-blue-100 px-2 py-0.5 rounded text-blue-800">demo@example.com</code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Password:</span>
                  <code className="bg-blue-100 px-2 py-0.5 rounded text-blue-800">demo123</code>
                </div>
              </div>
              <p className="text-xs text-blue-600 mt-2 italic">
                Use these credentials to explore the platform
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
