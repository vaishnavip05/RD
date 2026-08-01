import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Loader2, 
  GraduationCap, 
  AlertTriangle 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const Login = () => {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation / Error states
  const [emailError, setEmailError] = useState('');
  const [apiError, setApiError] = useState('');

  // If user is already logged in, redirect to main portal
  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  // Real-time email validation
  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    
    if (val.trim() === '') {
      setEmailError('');
      return;
    }

    const domainRegex = /^[a-zA-Z0-9._%+-]+@srmist\.edu\.in$/;
    if (!domainRegex.test(val.trim())) {
      setEmailError('Access is restricted to official @srmist.edu.in accounts only');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const emailStr = email.trim();
    if (!emailStr || !password) {
      setApiError('Please fill in all the fields');
      return;
    }

    // Double check email validation before submit
    const domainRegex = /^[a-zA-Z0-9._%+-]+@srmist\.edu\.in$/;
    if (!domainRegex.test(emailStr)) {
      setEmailError('Access is restricted to official @srmist.edu.in accounts only');
      toast.error('Invalid email domain!');
      return;
    }

    setIsSubmitting(true);
    
    // Attempt Login
    const result = await login(emailStr, password);
    
    setIsSubmitting(false);

    if (result.success) {
      toast.success('Successfully authenticated!');
      navigate('/');
    } else {
      setApiError(result.message);
      toast.error('Authentication failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Background Decorative Blur Bubbles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Portal Branding Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-indigo-600/20 text-indigo-400 rounded-2xl mb-4 border border-indigo-500/20">
            <GraduationCap className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white tracking-wide">SRMIST Chennai</h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Research Management Portal</p>
        </div>

        {/* Login Card */}
        <div className="glass-panel p-8 rounded-3xl shadow-2xl border border-slate-800/80">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-slate-100 font-display">Sign In</h3>
            <p className="text-xs text-slate-400 mt-1">Enter your academic credentials to manage projects</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* API / Auth Failure Alert Banner */}
            {apiError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{apiError}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-slate-400">Official Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
                <input 
                  id="email"
                  type="email"
                  placeholder="name@srmist.edu.in"
                  value={email}
                  onChange={handleEmailChange}
                  required
                  className={`w-full bg-slate-900/60 border ${
                    emailError ? 'border-amber-500/40 focus:border-amber-500' : 'border-slate-800 focus:border-indigo-500'
                  } rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-600 outline-none transition-all duration-200`}
                />
              </div>
              
              {/* Real-time Email Domain Warn Indicator */}
              {emailError && (
                <p className="text-[10px] text-amber-500 font-medium leading-normal">
                  {emailError}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold text-slate-400">Password</label>
                <span className="text-[10px] text-slate-500 cursor-not-allowed">Forgot Password?</span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
                <input 
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-10 pr-10 text-xs text-slate-200 placeholder-slate-600 outline-none transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !!emailError}
              className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/30 disabled:text-indigo-400/40 text-white font-medium text-xs rounded-xl shadow-lg shadow-indigo-600/10 cursor-pointer transition-all duration-200 active:scale-98"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Sign In to Portal</span>
              )}
            </button>

          </form>
        </div>

        {/* Footer Info */}
        <p className="text-center text-[10px] text-slate-600 mt-6 leading-relaxed">
          Authorized personnel access only. Unauthorised access attempts are logged and monitored under academic security regulations.
        </p>

      </div>
    </div>
  );
};

export default Login;
