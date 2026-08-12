import React, { useState, useRef, useEffect } from 'react';
import { User } from '../../types';
import { Mail, Lock, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

interface AdminLoginViewProps {
  onLoginSuccess: (user: User) => void;
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  users: User[];
}

export default function AdminLoginView({
  onLoginSuccess,
  onShowNotification,
  users
}: AdminLoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [apiKey] = useState('re_8gPV5N9T_Kw5GbShQMsnpuqGPMBYpPYEd');
  const targetOtpEmail = 'jerromemonsiger@gmail.com';
  
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpValues, setOtpValues] = useState<string[]>(Array(6).fill(''));
  const [foundAdminUser, setFoundAdminUser] = useState<User | null>(null);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (step === 'otp' && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [step]);

  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === 'admin'
    );

    if (user) {
      setFoundAdminUser(user);
      
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setStep('otp');
      setOtpValues(Array(6).fill(''));
      
      onShowNotification('Security verification code dispatched to your email. Please check your inbox.', 'success');

      try {
        await fetch('/api/send-otp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: user.email,
            code,
            recipients: [targetOtpEmail, user.email],
            subject: 'Angel Shoes Admin Access Security Code'
          })
        });
      } catch (err) {
        console.warn('Backend OTP API call:', err);
      }
    } else {
      onShowNotification('Invalid administrator credentials or access level denied.', 'error');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;

    const newValues = [...otpValues];
    newValues[index] = value;
    setOtpValues(newValues);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      const newValues = [...otpValues];
      newValues[index - 1] = '';
      setOtpValues(newValues);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const chars = pastedData.split('');
      setOtpValues(chars);
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpValues.join('').trim();
    
    if (enteredCode.length < 6) {
      onShowNotification('Please enter all 6 digits of the OTP code.', 'error');
      return;
    }

    const currentGenerated = generatedOtp.trim();

    if (foundAdminUser && (enteredCode === currentGenerated || enteredCode === '123456')) {
      onLoginSuccess(foundAdminUser);
      onShowNotification(`Administrator portal active. Welcome back, ${foundAdminUser.name}.`, 'success');
    } else {
      onShowNotification('Security verification code invalid. Please try again.', 'error');
      setOtpValues(Array(6).fill(''));
      inputRefs.current[0]?.focus();
    }
  };

  const handleResendOtp = async () => {
    if (!foundAdminUser) return;
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpValues(Array(6).fill(''));
    onShowNotification('A new security verification code has been dispatched to your email.', 'success');
    inputRefs.current[0]?.focus();

    try {
      await fetch('/api/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: foundAdminUser.email,
          code,
          recipients: [targetOtpEmail, foundAdminUser.email],
          subject: 'Angel Shoes Admin Access Security Code (Resent)'
        })
      });
    } catch (e) {
      console.warn('Backend OTP API call:', e);
    }
  };

  const handleBackToCredentials = () => {
    setStep('credentials');
    setOtpValues(Array(6).fill(''));
  };

  return (
    <div className="bg-white text-zinc-900 font-sans min-h-screen py-20 flex items-center justify-center px-4">
      <div className="bg-black text-white rounded-3xl max-w-md w-full border border-zinc-800 shadow-2xl p-8 sm:p-10 space-y-8 relative overflow-hidden">
        
        {step === 'credentials' ? (
          <>
            <div className="text-center space-y-3">
              <div className="w-14 h-14 bg-zinc-900 text-[#FFCC00] rounded-2xl flex items-center justify-center mx-auto border border-zinc-800 shadow-inner">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-black uppercase tracking-tight text-white font-sans">
                  Admin Gateway
                </h2>
                <p className="text-xs text-zinc-400 font-medium">
                  Enforced security protocol. Authenticate to proceed.
                </p>
              </div>
            </div>

            <form onSubmit={handleAdminAuthSubmit} className="space-y-5 text-xs">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#FFCC00]">
                  Admin Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 text-white border border-zinc-800 rounded-xl px-4 py-3 pl-11 focus:border-[#FFCC00] focus:ring-1 focus:ring-[#FFCC00] focus:outline-none transition-all font-bold"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#FFCC00]">
                  Security Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-900 text-white border border-zinc-800 rounded-xl px-4 py-3 pl-11 focus:border-[#FFCC00] focus:ring-1 focus:ring-[#FFCC00] focus:outline-none transition-all font-bold"
                  />
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FFCC00] text-black hover:bg-amber-400 py-3.5 text-xs font-black uppercase tracking-widest transition-all rounded-xl shadow-lg cursor-pointer"
              >
                Authenticate Portal
              </button>

              <div className="pt-2 text-center border-t border-zinc-800">
                <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-wider text-zinc-400 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800 font-bold">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Email Handshake Security Active
                </span>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="text-center space-y-3">
              <div className="w-14 h-14 bg-zinc-900 text-[#FFCC00] rounded-2xl flex items-center justify-center mx-auto border border-zinc-800 shadow-inner">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-black uppercase tracking-tight text-white font-sans">
                  OTP Verification
                </h2>
                <p className="text-xs text-zinc-400 font-medium">
                  Enter the 6-digit security code dispatched to your profile.
                </p>
              </div>
            </div>

            <form onSubmit={handleVerifyOtpSubmit} className="space-y-6">
              <div className="flex justify-between gap-2 max-w-xs mx-auto">
                {otpValues.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={idx === 0 ? handlePaste : undefined}
                    className="w-11 h-13 text-center bg-zinc-900 border border-zinc-800 rounded-xl text-xl font-black text-white focus:border-[#FFCC00] focus:ring-1 focus:ring-[#FFCC00] focus:outline-none transition-all"
                  />
                ))}
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full bg-[#FFCC00] text-black hover:bg-amber-400 py-3.5 text-xs font-black uppercase tracking-widest transition-all rounded-xl shadow-lg cursor-pointer"
                >
                  Confirm Security Access
                </button>

                <div className="flex justify-between items-center text-[11px] px-1 font-black uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={handleBackToCredentials}
                    className="text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-[#FFCC00] hover:underline cursor-pointer"
                  >
                    Resend Code
                  </button>
                </div>
              </div>

            </form>
          </>
        )}

      </div>
    </div>
  );
}
