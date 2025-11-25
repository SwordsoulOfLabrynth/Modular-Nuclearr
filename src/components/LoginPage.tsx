import { useState } from 'react';
import { Zap, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import type { User } from '../App';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';
import { logError } from '../utils/errorHandler';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validate inputs
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    if (!emailValidation.isValid || !passwordValidation.isValid) {
      setErrors({
        email: emailValidation.error,
        password: passwordValidation.error,
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Sanitize inputs
      const sanitizedEmail = sanitizeInput(email);
      
      // Mock authentication
      const isAdmin = sanitizedEmail.includes('admin');
      const user: User = {
        id: Math.random().toString(36).substring(2, 11),
        email: sanitizedEmail,
        name: isAdmin ? 'Admin User' : 'John Doe',
        role: isAdmin ? 'admin' : 'user',
        company: isAdmin ? undefined : 'Industrial Corp.'
      };
      
      toast.success('Login successful!');
      onLogin(user);
    } catch (error) {
      logError(error, 'Login');
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (role: 'admin' | 'user') => {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: role === 'admin' ? 'admin@smr.energy' : 'user@industrial.com',
      name: role === 'admin' ? 'Admin Demo' : 'User Demo',
      role,
      company: role === 'admin' ? undefined : 'Demo Industrial Corp.'
    };
    
    toast.success(`Logged in as ${role}`);
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-blue-500/20 p-4 rounded-2xl mb-4">
            <Zap className="w-12 h-12 text-blue-400" />
          </div>
          <h1 className="text-white text-3xl mb-2">SMR Energy Network</h1>
          <p className="text-blue-300">Small Modular Nuclear Reactor System</p>
        </div>

        {/* Login Form */}
        <div className="bg-blue-950/40 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8">
          <h2 className="text-white text-xl mb-6">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="text-blue-300 text-sm mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                  }}
                  className={`w-full bg-black/30 border rounded-lg pl-11 pr-4 py-3 text-white placeholder-blue-400/50 focus:outline-none focus:ring-2 transition-all ${
                    errors.email
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-500/20'
                  }`}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && (
                <div id="email-error" className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                  <AlertCircle className="w-3 h-3" />
                  {errors.email}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="password" className="text-blue-300 text-sm mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors(prev => ({ ...prev, password: undefined }));
                  }}
                  className={`w-full bg-black/30 border rounded-lg pl-11 pr-4 py-3 text-white placeholder-blue-400/50 focus:outline-none focus:ring-2 transition-all ${
                    errors.password
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-blue-500/20 focus:border-blue-400 focus:ring-blue-500/20'
                  }`}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
              </div>
              {errors.password && (
                <div id="password-error" className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                  <AlertCircle className="w-3 h-3" />
                  {errors.password}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-blue-300 cursor-pointer">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <a href="#" className="text-blue-400 hover:text-blue-300">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-all flex items-center justify-center gap-2 group font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Sign in to your account"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-500/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-blue-950/40 text-blue-400">Or try demo</span>
            </div>
          </div>

          {/* Demo Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDemoLogin('admin')}
              className="px-4 py-2 bg-purple-600/20 border border-purple-500/20 hover:bg-purple-600/30 text-purple-300 rounded-lg transition-all"
            >
              Admin Demo
            </button>
            <button
              onClick={() => handleDemoLogin('user')}
              className="px-4 py-2 bg-blue-600/20 border border-blue-500/20 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-all"
            >
              User Demo
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-blue-300 mt-6">
          Don't have an account?{' '}
          <a href="#" className="text-blue-400 hover:text-blue-300">
            Request Access
          </a>
        </p>
      </div>
    </div>
  );
}
