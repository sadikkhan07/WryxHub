import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, Sparkles, UserRound, X } from 'lucide-react';
import { LogoMark } from './Logo.jsx';
import Avatar from './Avatar.jsx';

export default function AuthModal({ mode, setMode, onClose, onComplete }) {
  const [identity, setIdentity] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setPassword('');
    setShowPassword(false);
  };

  const submit = (event) => {
    event.preventDefault();
    const rawName = mode === 'create' ? displayName : identity.split('@')[0];
    const cleanName = rawName.trim().replace(/[._-]+/g, ' ') || 'Wryx Explorer';
    const name = cleanName.replace(/\b\w/g, (letter) => letter.toUpperCase());
    onComplete({ name, handle: rawName.trim().toLowerCase().replace(/\s+/g, '') || 'explorer' });
  };

  const strength = Math.min(3, [password.length >= 8, /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length);

  return (
    <motion.div className="auth-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'join' ? 'Join WryxHub' : 'Create a WryxHub account'}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="auth-modal__close icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <aside className="auth-visual">
          <div className="auth-visual__brand"><LogoMark size={36} /><span>WryxHub</span></div>
          <div className="auth-visual__art">
            <div className="auth-orb"><div className="auth-orb__shine" /></div>
            <span className="auth-orbit auth-orbit--one"><Avatar name="Maya Chen" color={0} size={38} /></span>
            <span className="auth-orbit auth-orbit--two"><Avatar name="Alex Rivera" color={1} size={34} /></span>
            <span className="auth-orbit auth-orbit--three"><Avatar name="Sam Orbit" color={2} size={30} /></span>
          </div>
          <div className="auth-visual__copy">
            <span><Sparkles size={14} /> YOUR PEOPLE ARE WAITING</span>
            <h2>Good times are<br />better together.</h2>
            <p>One account. Every conversation, community, and late-night party.</p>
          </div>
          <div className="auth-visual__footer"><span><i /> 2,840 people online</span><span>∞ possibilities</span></div>
        </aside>

        <section className="auth-form-panel">
          <div className="auth-form-panel__top">
            <span>{mode === 'join' ? 'Welcome back, explorer' : 'A new universe awaits'}</span>
            <div className="auth-switch" role="tablist" aria-label="Account access">
              <button role="tab" aria-selected={mode === 'join'} className={mode === 'join' ? 'active' : ''} onClick={() => switchMode('join')}>Join</button>
              <button role="tab" aria-selected={mode === 'create'} className={mode === 'create' ? 'active' : ''} onClick={() => switchMode('create')}>Create</button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="auth-form-wrap"
              key={mode}
              initial={{ opacity: 0, x: mode === 'join' ? -18 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'join' ? 18 : -18 }}
              transition={{ duration: 0.25 }}
            >
              <h2>{mode === 'join' ? 'Jump back in.' : 'Make yourself at home.'}</h2>
              <p className="auth-form-wrap__subtitle">
                {mode === 'join' ? 'Your orbit has been waiting for you.' : 'Pick a name. Find your people. Start something.'}
              </p>

              <form onSubmit={submit} className="auth-form">
                {mode === 'create' && (
                  <label className="field">
                    <span>Display name</span>
                    <div className="field__control"><UserRound size={18} /><input autoFocus required value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="What should we call you?" maxLength={28} /></div>
                  </label>
                )}
                {mode === 'create' ? (
                  <label className="field">
                    <span>Email address</span>
                    <div className="field__control"><Mail size={18} /><input autoFocus={false} required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@somewhere.com" /></div>
                  </label>
                ) : (
                  <label className="field">
                    <span>Email or username</span>
                    <div className="field__control"><UserRound size={18} /><input autoFocus required value={identity} onChange={(e) => setIdentity(e.target.value)} placeholder="Your email or username" /></div>
                  </label>
                )}
                <label className="field">
                  <span>Password</span>
                  <div className="field__control">
                    <LockKeyhole size={18} />
                    <input required type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </label>

                {mode === 'create' && password && (
                  <div className="password-strength">
                    <div><i className={strength >= 1 ? 'on' : ''} /><i className={strength >= 2 ? 'on' : ''} /><i className={strength >= 3 ? 'on' : ''} /></div>
                    <span>{strength === 3 ? 'Strong password' : strength === 2 ? 'Getting there' : 'Add a number or symbol'}</span>
                  </div>
                )}

                {mode === 'join' && (
                  <div className="auth-form__options"><label><input type="checkbox" defaultChecked /> Remember me</label><button type="button">Forgot password?</button></div>
                )}

                <button className="button button--dark button--full auth-submit" type="submit">
                  {mode === 'join' ? 'Join the hub' : 'Create my universe'} <ArrowRight size={18} />
                </button>
              </form>

              <div className="auth-divider"><span>or keep exploring</span></div>
              <button className="guest-button" onClick={() => onComplete({ name: 'Guest Explorer', handle: 'guest' })}>
                <span className="guest-button__icon"><Sparkles size={17} /></span>
                <span><strong>Enter the demo</strong><small>No account needed · Poke around</small></span>
                <ArrowRight size={16} />
              </button>
              <p className="auth-terms">
                By continuing, you agree to our <button>Terms</button> and <button>Privacy Policy</button>.
              </p>
            </motion.div>
          </AnimatePresence>
        </section>
      </motion.div>
    </motion.div>
  );
}