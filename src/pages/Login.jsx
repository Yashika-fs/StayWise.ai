import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login for now
    console.log('Logging in with', email, password);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-surface relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-action-gold/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-staywise-blue/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md p-8 glass-card rounded-[2rem] shadow-2xl border border-white/40">
        <div className="text-center mb-8">
          <h2 className="font-display-lg text-[32px] text-staywise-blue font-bold">Welcome Back</h2>
          <p className="text-on-surface-variant font-body-md mt-2">Sign in to continue to StayWise.ai</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="font-label-sm uppercase text-text-muted tracking-wider block">Email</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">mail</span>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/50 border border-outline-variant focus:border-staywise-blue focus:ring-1 focus:ring-staywise-blue rounded-xl py-3 pl-12 pr-4 outline-none transition-all"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-label-sm uppercase text-text-muted tracking-wider block">Password</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">lock</span>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/50 border border-outline-variant focus:border-staywise-blue focus:ring-1 focus:ring-staywise-blue rounded-xl py-3 pl-12 pr-4 outline-none transition-all"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-staywise-blue focus:ring-staywise-blue" />
              <span className="font-label-sm text-on-surface-variant">Remember me</span>
            </label>
            <a href="#" className="font-label-sm text-action-gold hover:underline">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="w-full bg-staywise-blue text-white font-label-md py-4 rounded-xl shadow-lg shadow-staywise-blue/30 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
          >
            <span>Sign In</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </form>

        <p className="mt-8 text-center font-body-md text-on-surface-variant">
          Don't have an account? <Link to="/register" className="text-staywise-blue font-bold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
