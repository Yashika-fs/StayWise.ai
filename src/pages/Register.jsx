import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    console.log('Registering', name, email, password);
    navigate('/login');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-surface relative overflow-hidden py-12">
      {/* Background glowing orbs */}
      <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-action-gold/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-staywise-blue/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md p-8 glass-card rounded-[2rem] shadow-2xl border border-white/40">
        <div className="text-center mb-8">
          <h2 className="font-display-lg text-[32px] text-staywise-blue font-bold">Create Account</h2>
          <p className="text-on-surface-variant font-body-md mt-2">Join StayWise.ai for intelligent booking</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-2">
            <label className="font-label-sm uppercase text-text-muted tracking-wider block">Full Name</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">person</span>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/50 border border-outline-variant focus:border-staywise-blue focus:ring-1 focus:ring-staywise-blue rounded-xl py-3 pl-12 pr-4 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
          </div>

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
                placeholder="Create a password"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-action-gold text-white font-label-md py-4 rounded-xl shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 mt-4"
          >
            <span>Create Account</span>
            <span className="material-symbols-outlined text-[18px]">person_add</span>
          </button>
        </form>

        <p className="mt-8 text-center font-body-md text-on-surface-variant">
          Already have an account? <Link to="/login" className="text-staywise-blue font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
