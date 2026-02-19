import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { login } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 800)); // Simulate API call

    const success = login(email, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
    setLoading(false);
  };

  const handleDemo = () => {
    setEmail('demo@forkqueue.com');
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-950 to-dark-900" />
        <div className="absolute inset-0 hero-pattern" />
        {/* Decorative circles */}
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-700/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-3/4 left-1/4 w-48 h-48 bg-brand-400/5 rounded-full blur-2xl animate-float" />
      </div>

      {/* Floating food emoji decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['🍔', '🍕', '🍣', '🌮', '🥗', '🍜', '🥩', '🍰'].map((emoji, i) => (
          <span
            key={i}
            className="absolute text-4xl opacity-5 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + i * 0.5}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-500/20 border border-brand-500/30 rounded-2xl mb-4 glow-orange">
            <span className="text-3xl">🍽️</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-white mb-1">TRAY</h1>
          <p className="text-white/40 text-sm">Premium Food Ordering Platform</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-white/10 shadow-2xl">
          {/* Tabs */}
          <div className="flex rounded-xl bg-white/5 p-1 mb-6">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                !isSignUp ? 'bg-brand-500 text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isSignUp ? 'bg-brand-500 text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="animate-slide-up">
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  className="input-field"
                  required={isSignUp}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
                required
              />
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400 animate-shake">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Please wait...</span>
                </>
              ) : (
                <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="glass px-3 text-xs text-white/30">or continue with</span>
            </div>
          </div>

          {/* Social & Demo */}
          <div className="grid grid-cols-3 gap-2">
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200 text-sm text-white/70">
              <span className="text-lg">G</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200 text-sm text-white/70">
              <span className="text-lg">f</span>
            </button>
            <button
              onClick={handleDemo}
              className="flex items-center justify-center gap-1 py-2.5 rounded-xl border border-brand-500/30 bg-brand-500/10 hover:bg-brand-500/20 transition-all duration-200 text-xs font-semibold text-brand-400"
            >
              Demo
            </button>
          </div>

          <p className="text-center text-xs text-white/30 mt-5">
            By continuing, you agree to our{' '}
            <button className="text-brand-400 hover:underline">Terms of Service</button>
            {' '}and{' '}
            <button className="text-brand-400 hover:underline">Privacy Policy</button>
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { icon: '⚡', label: 'Fast Delivery' },
            { icon: '🔒', label: 'Secure Payment' },
            { icon: '⭐', label: 'Top Restaurants' },
          ].map(f => (
            <div key={f.label} className="glass-light rounded-xl p-3 text-center border border-white/5">
              <span className="text-2xl">{f.icon}</span>
              <p className="text-xs text-white/40 mt-1 font-medium">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
