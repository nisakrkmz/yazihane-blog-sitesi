import React, { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, Github, Chrome, ArrowRight, Check } from 'lucide-react'
import toast from 'react-hot-toast'

// Components
import { Button } from '../components/shared/Button'
import { Input } from '../components/shared/Input'
import { Card } from '../components/shared/Card'

// Hooks
import { useAuth } from '../hooks/useAuth'

// Types
interface RegisterFormData {
  username: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
  newsletter: boolean
}

interface RegisterFormErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
  acceptTerms?: string
  newsletter?: string
}

export const RegisterPage: React.FC = () => {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState<RegisterFormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    newsletter: false
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<RegisterFormErrors>({})
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: [] as string[]
  })

  // Password strength checker
  const checkPasswordStrength = (password: string) => {
    const feedback: string[] = []
    let score = 0

    if (password.length >= 8) { score += 1; feedback.push('At least 8 characters') } 
    else { feedback.push('Must be at least 8 characters') }

    if (/[a-z]/.test(password)) { score += 1; feedback.push('Contains lowercase letter') } 
    else { feedback.push('Add lowercase letter') }

    if (/[A-Z]/.test(password)) { score += 1; feedback.push('Contains uppercase letter') } 
    else { feedback.push('Add uppercase letter') }

    if (/[0-9]/.test(password)) { score += 1; feedback.push('Contains number') } 
    else { feedback.push('Add number') }

    if (/[^A-Za-z0-9]/.test(password)) { score += 1; feedback.push('Contains special character') } 
    else { feedback.push('Add special character') }

    return { score, feedback }
  }

  const validateForm = (): boolean => {
    const newErrors: RegisterFormErrors = {}

    // Username validation
    if (!formData.username) newErrors.username = 'Username is required'
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters'
    else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) newErrors.username = 'Username can only contain letters, numbers, and underscores'

    // Email validation
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address'

    // Password validation
    if (!formData.password) newErrors.password = 'Password is required'
    else if (passwordStrength.score < 3) newErrors.password = 'Password is too weak'

    // Confirm password validation
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'

    // Terms acceptance
    if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the terms and conditions'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    try {
      const msg = await register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        newsletter: formData.newsletter
      })
      toast.success(msg || 'Kayıt başarılı, yönlendiriliyorsunuz')
      navigate('/', { replace: true })
    } catch (error: any) {
      toast.error(error?.message || 'Kayıt başarısız')
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    try {
      toast.success(`Signing up with ${provider}...`)
    } catch (error) {
      toast.error(`Failed to sign up with ${provider}`)
    }
  }

  const handleInputChange = (field: keyof RegisterFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))
    if (field === 'password') setPasswordStrength(checkPasswordStrength(value as string))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-lg">
        <Card className="backdrop-blur-sm bg-white/80 shadow-xl border-0 p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600 text-sm">Join us and start your journey today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User size={16} className="text-gray-500" />
                Username
              </label>
              <Input 
                type="text" 
                value={formData.username} 
                onChange={handleInputChange('username')} 
                placeholder="Choose a username" 
                autoComplete="username" 
                disabled={loading}
                className={`transition-all duration-200 ${errors.username ? 'border-red-300 focus:border-red-500' : ''}`}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  {errors.username}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail size={16} className="text-gray-500" />
                Email Address
              </label>
              <Input 
                type="email" 
                value={formData.email} 
                onChange={handleInputChange('email')} 
                placeholder="Enter your email" 
                autoComplete="email" 
                disabled={loading}
                className={`transition-all duration-200 ${errors.email ? 'border-red-300 focus:border-red-500' : ''}`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock size={16} className="text-gray-500" />
                Password
              </label>
              <div className="relative">
                <Input 
                  type={showPassword ? 'text' : 'password'} 
                  value={formData.password} 
                  onChange={handleInputChange('password')} 
                  placeholder="Create a strong password" 
                  autoComplete="new-password" 
                  disabled={loading}
                  className={`pr-10 transition-all duration-200 ${errors.password ? 'border-red-300 focus:border-red-500' : ''}`}
                />
                <button 
                  type="button" 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" 
                  onClick={() => setShowPassword(prev => !prev)} 
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="space-y-2 mt-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i < passwordStrength.score 
                            ? passwordStrength.score <= 2 
                              ? 'bg-red-400' 
                              : passwordStrength.score === 3 
                                ? 'bg-yellow-400' 
                                : 'bg-green-400'
                            : 'bg-gray-200'
                        }`} 
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    {passwordStrength.feedback.map((item, idx) => (
                      <span 
                        key={idx} 
                        className={`flex items-center gap-1 ${
                          passwordStrength.score > idx ? 'text-green-600' : 'text-gray-400'
                        }`}
                      >
                        <Check size={12} className={passwordStrength.score > idx ? 'text-green-600' : 'text-gray-300'} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock size={16} className="text-gray-500" />
                Confirm Password
              </label>
              <div className="relative">
                <Input 
                  type={showConfirmPassword ? 'text' : 'password'} 
                  value={formData.confirmPassword} 
                  onChange={handleInputChange('confirmPassword')} 
                  placeholder="Confirm your password" 
                  autoComplete="new-password" 
                  disabled={loading}
                  className={`pr-10 transition-all duration-200 ${errors.confirmPassword ? 'border-red-300 focus:border-red-500' : ''}`}
                />
                <button 
                  type="button" 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" 
                  onClick={() => setShowConfirmPassword(prev => !prev)} 
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Checkboxes */}
            <div className="space-y-4 pt-2">
              {/* Terms Checkbox */}
              <div className="flex items-start gap-3">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleInputChange('acceptTerms')}
                    disabled={loading}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all"
                  />
                </div>
                <div className="text-sm">
                  <label htmlFor="acceptTerms" className="text-gray-700 cursor-pointer">
                    I agree to the{' '}
                    <Link to="/terms" className="text-blue-600 hover:text-blue-700 underline font-medium">
                      Terms of Service
                    </Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-blue-600 hover:text-blue-700 underline font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                  {errors.acceptTerms && (
                    <p className="text-red-500 text-xs mt-1">{errors.acceptTerms}</p>
                  )}
                </div>
              </div>

              {/* Newsletter Checkbox */}
              <div className="flex items-start gap-3">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    id="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange('newsletter')}
                    disabled={loading}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all"
                  />
                </div>
                <label htmlFor="newsletter" className="text-sm text-gray-700 cursor-pointer">
                  Subscribe to our newsletter for updates and tips
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              disabled={loading} 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating Account...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Create Account
                  <ArrowRight size={18} />
                </span>
              )}
            </Button>
          </form>

          {/* Social Login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button 
                type="button"
                variant="outline" 
                onClick={() => handleSocialLogin('google')}
                className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <Chrome size={18} />
                Google
              </Button>
              <Button 
                type="button"
                variant="outline" 
                onClick={() => handleSocialLogin('github')}
                className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                <Github size={18} />
                GitHub
              </Button>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-blue-600 hover:text-blue-700 font-semibold underline transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
