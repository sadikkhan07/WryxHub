import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from './components/Landing.jsx';
import AuthModal from './components/AuthModal.jsx';
import Home from './components/Home.jsx';

export default function App() {
  const [page, setPage] = useState('landing');
  const [authMode, setAuthMode] = useState(null);
  const [user, setUser] = useState(null);

  const enterHub = (profile) => {
    setUser(profile);
    setAuthMode(null);
    setPage('home');
    window.scrollTo(0, 0);
  };

  const logout = () => {
    setPage('landing');
    setUser(null);
    setAuthMode(null);
  };

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        {page === 'landing' ? (
          <motion.div key="landing" exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
            <Landing onAuth={setAuthMode} onDemo={() => enterHub({ name: 'Guest Explorer', handle: 'guest' })} />
          </motion.div>
        ) : (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
            <Home user={user} onLogout={logout} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {authMode && (
          <AuthModal
            mode={authMode}
            setMode={setAuthMode}
            onClose={() => setAuthMode(null)}
            onComplete={enterHub}
          />
        )}
      </AnimatePresence>
    </>
  );
}