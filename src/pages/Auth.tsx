import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FileText, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { toast } from 'sonner';
export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useStore();
  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!email) newErrors.email = 'Email is required';else
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';else
    if (password.length < 6)
    newErrors.password = 'Password must be at least 6 characters';
    if (!isLogin) {
      if (!fullName) newErrors.fullName = 'Full name is required';
      if (password !== confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Mock successful auth
      login({
        id: Math.random().toString(36).substring(2, 9),
        fullName: isLogin ? 'Demo User' : fullName,
        email: email
      });
      toast.success(
        isLogin ? 'Successfully logged in!' : 'Account created successfully!'
      );
      navigate('/dashboard');
    }, 1000);
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center items-center gap-2 mb-6">
          <div className="bg-brand-900 p-2 rounded-xl shadow-sm">
            <FileText className="h-8 w-8 text-white" />
          </div>
          <span className="font-bold text-3xl tracking-tight text-brand-900">
            DERMA
          </span>
        </Link>
        <h2 className="mt-2 text-center text-2xl font-bold tracking-tight text-slate-900">
          {isLogin ? 'Sign in to your account' : 'Create your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setErrors({});
            }}
            className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
            
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200 sm:rounded-2xl sm:px-10">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {!isLogin &&
            <div>
                <label
                htmlFor="fullName"
                className="block text-sm font-medium text-slate-700">
                
                  Full Name
                </label>
                <div className="mt-1">
                  <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`block w-full appearance-none rounded-lg border ${errors.fullName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500'} px-3 py-2 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-1 sm:text-sm`} />
                
                  {errors.fullName &&
                <p className="mt-1 text-sm text-red-600">
                      {errors.fullName}
                    </p>
                }
                </div>
              </div>
            }

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700">
                
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`block w-full appearance-none rounded-lg border ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500'} px-3 py-2 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-1 sm:text-sm`} />
                
                {errors.email &&
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                }
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700">
                
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`block w-full appearance-none rounded-lg border ${errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500'} px-3 py-2 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-1 sm:text-sm`} />
                
                {errors.password &&
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                }
              </div>
            </div>

            {!isLogin &&
            <div>
                <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-slate-700">
                
                  Confirm Password
                </label>
                <div className="mt-1">
                  <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`block w-full appearance-none rounded-lg border ${errors.confirmPassword ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-500'} px-3 py-2 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-1 sm:text-sm`} />
                
                  {errors.confirmPassword &&
                <p className="mt-1 text-sm text-red-600">
                      {errors.confirmPassword}
                    </p>
                }
                </div>
              </div>
            }

            {isLogin &&
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                
                  <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-slate-900">
                  
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a
                  href="#"
                  className="font-medium text-brand-600 hover:text-brand-500">
                  
                    Forgot password?
                  </a>
                </div>
              </div>
            }

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full justify-center items-center rounded-lg border border-transparent bg-brand-900 py-2.5 px-4 text-sm font-medium text-white shadow-sm hover:bg-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-colors">
                
                {isLoading ?
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24">
                  
                    <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4">
                  </circle>
                    <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                  </path>
                  </svg> :
                isLogin ?
                'Sign in' :

                'Create account'
                }
              </button>
            </div>
          </form>

          {/* Demo note */}
          <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="flex">
              <div className="flex-shrink-0">
                <CheckCircle2
                  className="h-5 w-5 text-blue-400"
                  aria-hidden="true" />
                
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Demo Mode</h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>
                    Any email/password will work. Data is saved locally in your
                    browser.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}