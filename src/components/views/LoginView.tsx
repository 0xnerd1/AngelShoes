import React, { useState } from 'react';
import { User } from '../../types';
import { Mail, Lock, UserCheck, ShieldCheck } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  users: User[];
  onAddUser: (user: User) => void;
}

export default function LoginView({
  onLoginSuccess,
  onShowNotification,
  users,
  onAddUser
}: LoginViewProps) {
  const [isRegister, setIsRegister] = useState(true);

  // Form parameters
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    if (isRegister) {
      if (!name) return;
      
      const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        onShowNotification('An account with this email already exists.', 'error');
        return;
      }

      const newUser: User = {
        id: 'usr-' + Date.now(),
        name,
        email,
        password,
        role: 'customer'
      };

      onAddUser(newUser);
      setIsRegister(false);
      setPassword('');
      onShowNotification(`Account created successfully, ${name}! Please sign in with your credentials.`, 'success');
    } else {
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (user) {
        onLoginSuccess(user);
        onShowNotification(`Welcome back, ${user.name}!`, 'success');
      } else {
        onShowNotification('Invalid credentials. Check your email or password.', 'error');
      }
    }
  };

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-16 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl max-w-md w-full border border-zinc-200/80 shadow-xl p-8 sm:p-10 space-y-7">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 bg-gradient-to-br from-[#3b2716] via-[#281c12] to-[#1a120b] text-[#d09b68] rounded-2xl flex items-center justify-center mx-auto shadow-md border border-[#d09b68]/30">
            <svg className="w-7 h-7 text-[#d09b68]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3.5L4.5 19.5h3.8l1.7-4h4l1.7 4h3.8L12 3.5z" />
              <path d="M10.8 12.5h2.4" strokeWidth="1.8" />
              <path d="M7 8.5c1.8-1 3.2-1 5-1s3.2 0 5 1" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="space-y-1">
            <span className="font-logo text-sm font-extrabold tracking-[0.12em] text-[#825838] uppercase block">
              ANGEL SHOES
            </span>
            <h2 className="text-2xl font-extrabold text-[#1a120b] tracking-tight">
              {isRegister ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="text-xs text-zinc-500 font-medium max-w-xs mx-auto">
              {isRegister 
                ? 'Register for express checkout, order tracking, and exclusive footwear releases.' 
                : 'Sign in to manage your profile and view past orders.'}
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 bg-[#f4ede4] p-1 rounded-xl text-xs font-bold text-zinc-600">
          <button
            type="button"
            onClick={() => setIsRegister(true)}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              isRegister ? 'bg-white text-[#1a120b] shadow-xs' : 'hover:text-[#1a120b]'
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(false)}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              !isRegister ? 'bg-white text-[#1a120b] shadow-xs' : 'hover:text-[#1a120b]'
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
          {isRegister && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-3 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-3 pl-10 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none transition-all"
              />
              <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-3 pl-10 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none transition-all"
              />
              <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#825838] hover:bg-[#6e472a] text-white py-3.5 text-xs font-bold uppercase tracking-wider transition-all rounded-xl shadow-md cursor-pointer mt-2 flex items-center justify-center gap-2"
          >
            {isRegister ? <UserCheck className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
            <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
          </button>
        </form>

        {/* Security Assurance */}
        <div className="pt-2 text-center border-t border-zinc-100">
          <span className="inline-flex items-center gap-1.5 text-[10px] text-zinc-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#825838]" />
            256-Bit SSL Encrypted & Private Account Management
          </span>
        </div>

      </div>
    </div>
  );
}
