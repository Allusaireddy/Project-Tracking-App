import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { supabase } from './supabaseClient';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!session) {
    return <Auth onLogin={setSession} />;
  }

  return (
    <div className="app-container" style={{ position: 'relative' }}>
       <div style={{ position: 'absolute', bottom: '24px', right: '24px', zIndex: 1000 }}>
           <button className="secondary text-sm" style={{ padding: '8px 16px', background: 'var(--panel-bg)', backdropFilter: 'blur(10px)' }} onClick={() => supabase.auth.signOut()}>
              Log Out ({session.user?.email})
           </button>
       </div>
      <Dashboard user={session.user} />
    </div>
  );
}

export default App;
