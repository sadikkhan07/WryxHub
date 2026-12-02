import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Gamepad2, MessagesSquare, Orbit, Radio, Sparkles, Users, Zap } from 'lucide-react';
import Logo from './Logo.jsx';
import ThreeScene from './ThreeScene.jsx';
import Avatar from './Avatar.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Landing({ onAuth, onDemo }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="landing">
      <div className="landing__noise" />
      <header className="landing-nav">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <nav className="landing-nav__links" aria-label="Main navigation">
          <button onClick={() => scrollTo('universe')}>Universe</button>
          <button onClick={() => scrollTo('parties')}>Parties</button>
          <button onClick={() => scrollTo('community')}>Community</button>
        </nav>
        <div className="landing-nav__actions">
          <button className="text-button" onClick={() => onAuth('join')}>Join</button>
          <button className="button button--dark button--small" onClick={() => onAuth('create')}>
            Create account <ArrowUpRight size={16} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__glow hero__glow--one" />
          <div className="hero__glow hero__glow--two" />
          <div className="hero__copy">
            <motion.div className="eyebrow" initial="hidden" animate="visible" custom={0.05} variants={fadeUp}>
              <span className="eyebrow__dot" /> YOUR SOCIAL UNIVERSE <Sparkles size={14} />
            </motion.div>
            <motion.h1 className="hero__title" initial="hidden" animate="visible" custom={0.13} variants={fadeUp}>
              Wryx<span>Hub</span>
            </motion.h1>
            <motion.p className="hero__tagline" initial="hidden" animate="visible" custom={0.22} variants={fadeUp}>
              Your world. <em>In orbit.</em>
            </motion.p>
            <motion.p className="hero__description" initial="hidden" animate="visible" custom={0.29} variants={fadeUp}>
              A new dimension for hanging out. Jump into live parties, build your corner of the internet, and keep your favorite people close.
            </motion.p>
            <motion.div className="hero__actions" initial="hidden" animate="visible" custom={0.36} variants={fadeUp}>
              <button className="button button--dark button--large" onClick={() => onAuth('create')}>
                Create your hub <ArrowRight size={19} />
              </button>
              <button className="button button--outline button--large" onClick={() => onAuth('join')}>
                Join WryxHub
              </button>
            </motion.div>
            <motion.button className="demo-link" onClick={onDemo} initial="hidden" animate="visible" custom={0.43} variants={fadeUp}>
              <span className="play-dot"><ArrowRight size={13} /></span>
              Explore the live demo
            </motion.button>
            <motion.div className="hero__proof" initial="hidden" animate="visible" custom={0.49} variants={fadeUp}>
              <div className="avatar-stack">
                <Avatar name="Maya Chen" color={0} size={32} />
                <Avatar name="Alex Rivera" color={1} size={32} />
                <Avatar name="Sam Orbit" color={2} size={32} />
                <Avatar name="Rin Fox" color={4} size={32} />
              </div>
              <span><strong>12,000+</strong> humans already in orbit</span>
            </motion.div>
          </div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__halo" />
            <ThreeScene />
            <motion.div
              className="floating-card floating-card--party"
              animate={{ y: [0, -10, 0], rotate: [-2, -0.5, -2] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="floating-card__icon"><Radio size={18} /></span>
              <span><strong>Midnight radio</strong><small><i>8</i> listening now</small></span>
              <span className="sound-bars"><i /><i /><i /><i /></span>
            </motion.div>
            <motion.div
              className="floating-card floating-card--friend"
              animate={{ y: [0, 9, 0], rotate: [2, 0.5, 2] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Avatar name="Maya Chen" color={0} size={36} status="online" />
              <span><strong>Maya joined your party</strong><small>Just now · Design lounge</small></span>
              <span className="floating-card__check"><Check size={14} /></span>
            </motion.div>
            <div className="hero__drag-hint"><Orbit size={14} /> Move your cursor to explore</div>
          </motion.div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...Array(2)].map((_, group) => (
              <div className="marquee__group" key={group}>
                <span>CHAT WITHOUT LIMITS</span><Sparkles size={18} />
                <span>PARTIES AFTER DARK</span><Orbit size={18} />
                <span>YOUR PEOPLE, YOUR WORLD</span><Zap size={18} />
                <span>ALWAYS IN ORBIT</span><Radio size={18} />
              </div>
            ))}
          </div>
        </div>

        <section className="universe-section" id="universe">
          <div className="section-heading">
            <span className="section-heading__eyebrow">NOT ANOTHER GROUP CHAT</span>
            <h2>Less scrolling.<br /><em>More hanging out.</em></h2>
            <p>WryxHub brings your conversations, communities, and spontaneous plans into one beautifully social space.</p>
          </div>
          <div className="feature-grid">
            <motion.article className="feature-card feature-card--violet" whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
              <div className="feature-card__top"><span className="feature-card__number">01</span><MessagesSquare size={26} /></div>
              <div className="mini-chat">
                <div><Avatar name="Maya Chen" color={0} size={28} /><span>This place feels different ✨</span></div>
                <div className="mini-chat__mine">Right? Like our own little planet.</div>
                <div><Avatar name="Alex Rivera" color={1} size={28} /><span>I'm never leaving.</span></div>
              </div>
              <h3>Conversations with a pulse</h3>
              <p>Rich channels, instant replies, and all the little moments that make a community feel alive.</p>
            </motion.article>
            <motion.article className="feature-card feature-card--pink" id="parties" whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
              <div className="feature-card__top"><span className="feature-card__number">02</span><Radio size={26} /></div>
              <div className="party-orbit">
                <div className="party-orbit__center"><Users size={24} /></div>
                <span style={{ '--i': 0 }}><Avatar name="Maya Chen" color={0} size={34} /></span>
                <span style={{ '--i': 1 }}><Avatar name="Alex Rivera" color={1} size={34} /></span>
                <span style={{ '--i': 2 }}><Avatar name="Sam Orbit" color={2} size={34} /></span>
                <span style={{ '--i': 3 }}><Avatar name="Rin Fox" color={4} size={34} /></span>
              </div>
              <h3>Parties that pull you in</h3>
              <p>Drop into voice, video, music, or games. No links, no setup—just show up and be together.</p>
            </motion.article>
            <motion.article className="feature-card feature-card--lime" whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
              <div className="feature-card__top"><span className="feature-card__number">03</span><Gamepad2 size={26} /></div>
              <div className="community-card">
                <div className="community-card__banner"><Sparkles size={20} /></div>
                <div className="community-card__body">
                  <span className="community-card__icon">W</span>
                  <strong>The After Hours</strong>
                  <small>A cozy place for night owls</small>
                  <div><span><i /> 248 online</span><button>Joined <Check size={12} /></button></div>
                </div>
              </div>
              <h3>Find your kind of weird</h3>
              <p>From tiny friend groups to sprawling communities, there’s always a new world waiting for you.</p>
            </motion.article>
          </div>
        </section>

        <section className="community-section" id="community">
          <div className="community-section__orb"><Orbit size={64} /></div>
          <span className="section-heading__eyebrow">YOUR CORNER OF THE INTERNET</span>
          <h2>There’s a place for you here.</h2>
          <p>Come for the channels. Stay for the people.</p>
          <button className="button button--light button--large" onClick={() => onAuth('create')}>
            Claim your username <ArrowRight size={19} />
          </button>
          <small>Free to join · Set up in under a minute</small>
        </section>
      </main>

      <footer className="landing-footer">
        <Logo light />
        <span>Made for the chronically online, with love.</span>
        <div><button>Privacy</button><button>Terms</button><button>X / Twitter</button></div>
      </footer>
    </div>
  );
}