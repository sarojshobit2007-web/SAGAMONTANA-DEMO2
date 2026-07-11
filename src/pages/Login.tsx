import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from || '/account'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signIn(email, password)
      toast.success('Welcome back!', 'You are now signed in.')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error('Sign in failed', err instanceof Error ? err.message : 'Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-luxury-charcoal">
      {/* Left visual */}
      <div className="relative hidden lg:block">
        <img
          src="/hero-bedroom.png"
          alt="Luxury villa interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-luxury-charcoal/40 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12">
          <div className="gold-divider ml-0 mb-4" />
          <h2 className="font-display text-4xl text-white font-light leading-tight">
            Welcome back to<br />
            <span className="gradient-text font-bold">Saga Montana</span>
          </h2>
          <p className="text-white/70 mt-3 max-w-md">
            Sign in to manage your reservations and explore our exclusive villas.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12">
        <Link
          to="/"
          className="flex items-center gap-2 text-white/60 hover:text-luxury-gold text-sm tracking-wider uppercase mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md mx-auto"
        >
          <span className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-medium">Member Access</span>
          <h1 className="font-serif text-4xl text-white font-bold mt-2 mb-8">Sign In</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-white/70 text-xs uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 btn-gold py-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-luxury-charcoal/40 border-t-luxury-charcoal rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-white/50 text-sm mt-8 text-center">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-luxury-gold hover:underline font-medium">
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
