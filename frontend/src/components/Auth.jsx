import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { LogIn, UserPlus } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Check your email for the confirmation link, or log in if auto-confirm is enabled!');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.session) onLogin(data.session);
      }
    } catch (err) {
      alert("Auth Error: " + err.message + "\n\n(Tip: Ensure you pasted your anon key inside frontend/src/supabaseClient.js!)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex" style={{ height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(22, 27, 34, 0.9)' }}>
        <h2 className="font-semibold text-2xl text-center" style={{ background: 'linear-gradient(90deg, #58a6ff, #bd93f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isSignUp ? 'Create Account' : 'Welcome to ProjectFlow'}
        </h2>
        <form onSubmit={handleAuth} className="flex flex-col gap-4 mt-4">
          <input 
            type="email" 
            placeholder="Email address" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '14px' }}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ padding: '14px' }}
          />
          <button type="submit" disabled={loading} style={{ padding: '14px', fontSize: '16px' }}>
            {isSignUp ? <UserPlus size={18} /> : <LogIn size={18} />}
            {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>
        <div className="text-sm text-center text-gray mt-2" style={{ cursor: 'pointer', '&:hover': { color: '#f0f6fc' } }} onClick={() => setIsSignUp(!isSignUp)}>
          {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </div>
      </div>
    </div>
  );
}
