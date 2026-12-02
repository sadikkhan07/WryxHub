import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, AtSign, BadgeCheck, Bell, Check, ChevronDown, ChevronRight, CirclePlus,
  Command, Compass, Gamepad2, Gift, Hash, Headphones, Heart, Menu, MessageCircle,
  Mic, MoreHorizontal, Music2, PanelRight, Pin, Plus, Radio, Search, Send, Settings,
  ShieldCheck, Smile, Sparkles, UserPlus, Users, Volume2, X, Zap,
} from 'lucide-react';
import Avatar from './Avatar.jsx';
import { LogoMark } from './Logo.jsx';

const friends = [
  { id: 'maya', name: 'Maya Chen', handle: 'mayaverse', status: 'online', activity: 'In Design Lounge', color: 0 },
  { id: 'alex', name: 'Alex Rivera', handle: 'alexafterdark', status: 'online', activity: 'Playing Stardew Valley', color: 1 },
  { id: 'sam', name: 'Sam Orbit', handle: 'samorbit', status: 'idle', activity: 'Away for 10m', color: 2 },
  { id: 'rin', name: 'Rin Fox', handle: 'rinfox', status: 'online', activity: 'Listening to synthwave', color: 4 },
  { id: 'noor', name: 'Noor Patel', handle: 'noorpatel', status: 'dnd', activity: 'Do not disturb', color: 3 },
  { id: 'jules', name: 'Jules Martin', handle: 'julesm', status: 'offline', activity: 'Last seen 2h ago', color: 5 },
];

const channels = [
  { id: 'general', name: 'general', description: 'The town square for everyone', icon: Hash },
  { id: 'design-lab', name: 'design-lab', description: 'Make cool things together', icon: Hash },
  { id: 'gaming-den', name: 'gaming-den', description: 'LFG, clips, and controller throws', icon: Gamepad2 },
  { id: 'music-lounge', name: 'music-lounge', description: 'Pass the aux, share the vibe', icon: Music2 },
];

const starterMessages = {
  general: [
    { id: 1, author: 'Maya Chen', color: 0, time: '9:32 AM', content: 'Morning, internet people ☀️ What are we making today?' },
    { id: 2, author: 'Sam Orbit', color: 2, time: '9:35 AM', content: 'I have approximately 47 tabs open, so clearly something great.' },
    { id: 3, author: 'Rin Fox', color: 4, time: '9:41 AM', content: 'Coffee first. World domination after.', reactions: [{ emoji: '☕', count: 4 }, { emoji: '✨', count: 2 }] },
  ],
  'design-lab': [
    { id: 1, author: 'Maya Chen', color: 0, time: '9:38 AM', content: 'Okay, I finally cleaned up our little corner of the internet. The new orbit concept is ready ✨', reactions: [{ emoji: '💜', count: 6 }] },
    { id: 2, author: 'Alex Rivera', color: 1, time: '9:40 AM', content: 'The colors are *chef’s kiss*. It feels playful without trying too hard.', reactions: [{ emoji: '🙌', count: 3 }] },
    { id: 3, author: 'Maya Chen', color: 0, time: '9:41 AM', content: 'Here’s the working file. Come move things around and break stuff with me.', attachment: { name: 'wryxhub-universe.fig', meta: 'Figma file · 8.4 MB' } },
    { id: 4, author: 'Rin Fox', color: 4, time: '9:44 AM', content: 'Already inside. Whoever added the tiny orbiting moons: I see you. 10/10.', reactions: [{ emoji: '🚀', count: 5 }, { emoji: '💜', count: 2 }] },
  ],
  'gaming-den': [
    { id: 1, author: 'Alex Rivera', color: 1, time: '8:12 PM', content: 'Squad check. Who is queueing tonight?', reactions: [{ emoji: '🙋', count: 3 }] },
    { id: 2, author: 'Noor Patel', color: 3, time: '8:15 PM', content: 'Me. But I refuse to be blamed for our landing spot this time.' },
    { id: 3, author: 'Sam Orbit', color: 2, time: '8:17 PM', content: 'No promises. I saw a shiny building and made a choice.' },
  ],
  'music-lounge': [
    { id: 1, author: 'Rin Fox', color: 4, time: '10:04 PM', content: 'Tonight’s frequency: dreamy synths, soft beats, zero bad vibes.', attachment: { name: 'after hours — vol. 04', meta: 'Collaborative playlist · 24 tracks' } },
    { id: 2, author: 'Maya Chen', color: 0, time: '10:08 PM', content: 'Adding that one song I always play at 1AM. You know the one.', reactions: [{ emoji: '🎧', count: 4 }] },
  ],
  'dm-maya': [
    { id: 1, author: 'Maya Chen', color: 0, time: '11:24 AM', content: 'Hey you! Are we still on for the movie party later?' },
    { id: 2, author: 'You', color: 5, time: '11:26 AM', content: 'Absolutely. I’ll bring the unreasonably large snack list.', own: true },
    { id: 3, author: 'Maya Chen', color: 0, time: '11:27 AM', content: 'Perfect. It’s a date. I mean— a friend date. A group date. You know what I mean.', reactions: [{ emoji: '😂', count: 1 }] },
  ],
};

const parties = [
  { id: 'design', name: 'Design after dark', detail: 'Figma & feelings', listeners: ['Maya Chen', 'Alex Rivera', 'Rin Fox'], count: 6, color: 'violet', icon: Sparkles },
  { id: 'radio', name: 'Midnight radio', detail: 'Ambient · electronic', listeners: ['Sam Orbit', 'Noor Patel'], count: 8, color: 'pink', icon: Radio },
  { id: 'ranked', name: 'Ranked but relaxed', detail: 'Gaming · All levels', listeners: ['Alex Rivera', 'Jules Martin'], count: 4, color: 'lime', icon: Gamepad2 },
];

const discoverWorlds = [
  { name: 'The After Hours', members: '12.8K', online: '248', category: 'Night owls & creatives', color: 'violet', icon: '✦' },
  { name: 'Pixel Pals', members: '8.2K', online: '184', category: 'Games & good company', color: 'pink', icon: '◈' },
  { name: 'Soft Focus', members: '5.6K', online: '96', category: 'Music, art & slow living', color: 'lime', icon: '❋' },
  { name: 'Build in Public', members: '9.1K', online: '142', category: 'Makers & indie hackers', color: 'orange', icon: '↗' },
  { name: 'Cozy Corner', members: '18.4K', online: '421', category: 'Wholesome hangouts', color: 'blue', icon: '☕' },
  { name: 'Main Character Club', members: '6.7K', online: '117', category: 'Fashion & self expression', color: 'rose', icon: '♡' },
];

function LogoButton({ active, children, label, onClick, className = '' }) {
  return <button className={`server-button ${active ? 'active' : ''} ${className}`} onClick={onClick} aria-label={label} title={label}>{children}</button>;
}

export default function Home({ user, onLogout }) {
  const [view, setView] = useState('chat');
  const [activeChannel, setActiveChannel] = useState('design-lab');
  const [activeDm, setActiveDm] = useState(null);
  const [messages, setMessages] = useState(starterMessages);
  const [draft, setDraft] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [friendTab, setFriendTab] = useState('online');
  const [joinedParties, setJoinedParties] = useState(['design']);
  const [toast, setToast] = useState('');
  const [friendQuery, setFriendQuery] = useState('');
  const chatEndRef = useRef(null);
  const searchRef = useRef(null);
  const toastTimer = useRef(null);

  const activeChannelData = channels.find((channel) => channel.id === activeChannel);
  const conversationKey = activeDm ? `dm-${activeDm.id}` : activeChannel;
  const currentMessages = messages[conversationKey] || [];
  const conversationName = activeDm ? activeDm.name : activeChannelData?.name;
  const conversationDescription = activeDm ? activeDm.activity : activeChannelData?.description;

  const notify = (text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [currentMessages.length, conversationKey]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setLeftOpen(false);
        setRightOpen(false);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const switchChannel = (id) => {
    setActiveChannel(id);
    setActiveDm(null);
    setView('chat');
    setLeftOpen(false);
  };

  const openDm = (friend) => {
    setActiveDm(friend);
    setView('chat');
    setLeftOpen(false);
    if (!messages[`dm-${friend.id}`]) {
      setMessages((previous) => ({
        ...previous,
        [`dm-${friend.id}`]: [
          { id: 1, author: friend.name, color: friend.color, time: 'Now', content: `Hey! You found our little corner. What’s up?` },
        ],
      }));
    }
  };

  const sendMessage = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    const newMessage = {
      id: Date.now(),
      author: user.name,
      color: 5,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      content: draft.trim(),
      own: true,
    };
    setMessages((previous) => ({ ...previous, [conversationKey]: [...(previous[conversationKey] || []), newMessage] }));
    setDraft('');
  };

  const toggleParty = (party) => {
    const joined = joinedParties.includes(party.id);
    setJoinedParties((previous) => joined ? previous.filter((id) => id !== party.id) : [...previous, party.id]);
    notify(joined ? `You left ${party.name}` : `You’re in ${party.name} — say hi!`);
  };

  const searchResults = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return { channels: channels.slice(0, 3), friends: friends.filter((friend) => friend.status === 'online').slice(0, 3) };
    return {
      channels: channels.filter((channel) => channel.name.includes(query) || channel.description.toLowerCase().includes(query)),
      friends: friends.filter((friend) => friend.name.toLowerCase().includes(query) || friend.handle.includes(query)),
    };
  }, [searchQuery]);

  const visibleFriends = friends.filter((friend) => {
    const matchesTab = friendTab === 'all' || (friendTab === 'online' ? ['online', 'idle', 'dnd'].includes(friend.status) : friend.status === 'offline');
    const matchesQuery = `${friend.name} ${friend.handle}`.toLowerCase().includes(friendQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="app-shell">
      <aside className="server-rail" aria-label="Servers">
        <button className="server-rail__home" onClick={() => { setView('chat'); setActiveDm(null); }} aria-label="WryxHub home"><LogoMark size={42} /></button>
        <div className="server-rail__divider" />
        <LogoButton active label="WryxHub Central"><span className="server-button__letter">W</span><i className="server-button__notification" /></LogoButton>
        <LogoButton label="The After Hours" onClick={() => notify('The After Hours is ready to explore')}><span>✦</span></LogoButton>
        <LogoButton label="Pixel Pals" onClick={() => notify('Pixel Pals is ready to explore')}><Gamepad2 size={21} /></LogoButton>
        <LogoButton label="Add a server" onClick={() => notify('Your new world starts here')} className="server-button--add"><Plus size={22} /></LogoButton>
        <div className="server-rail__spacer" />
        <LogoButton label="Discover worlds" onClick={() => setView('discover')}><Compass size={22} /></LogoButton>
        <button className="server-rail__avatar" onClick={onLogout} title="Log out"><Avatar name={user.name} color={5} size={38} status="online" /></button>
      </aside>

      <header className="app-topbar">
        <div className="app-topbar__left">
          <button className="icon-button mobile-menu" onClick={() => setLeftOpen(true)} aria-label="Open channels"><Menu size={20} /></button>
          <button className="server-switcher" onClick={() => notify('You’re home at WryxHub Central')}>
            <span className="server-switcher__icon">W</span>
            <strong>WryxHub Central</strong>
            <ChevronDown size={15} />
          </button>
          <nav className="app-nav" aria-label="Hub navigation">
            <button className={view === 'chat' ? 'active' : ''} onClick={() => setView('chat')}><MessageCircle size={16} /> Chat</button>
            <button className={view === 'friends' ? 'active' : ''} onClick={() => setView('friends')}><Users size={16} /> Friends <i>3</i></button>
            <button className={view === 'discover' ? 'active' : ''} onClick={() => setView('discover')}><Compass size={16} /> Discover</button>
          </nav>
        </div>

        <div className="global-search">
          <Search size={17} />
          <input
            ref={searchRef}
            value={searchQuery}
            onChange={(event) => { setSearchQuery(event.target.value); setSearchOpen(true); }}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 160)}
            placeholder="Search your universe"
            aria-label="Search channels and friends"
          />
          <kbd><Command size={11} /> K</kbd>
          {searchOpen && (
            <div className="search-results">
              <div className="search-results__heading">{searchQuery ? `Results for “${searchQuery}”` : 'Quick switcher'}</div>
              {searchResults.channels.length > 0 && <span className="search-results__label">CHANNELS</span>}
              {searchResults.channels.map((channel) => (
                <button key={channel.id} onMouseDown={() => { switchChannel(channel.id); setSearchQuery(''); setSearchOpen(false); }}>
                  <span className="search-result__icon"><Hash size={16} /></span><span><strong>#{channel.name}</strong><small>{channel.description}</small></span><ChevronRight size={14} />
                </button>
              ))}
              {searchResults.friends.length > 0 && <span className="search-results__label">PEOPLE</span>}
              {searchResults.friends.map((friend) => (
                <button key={friend.id} onMouseDown={() => { openDm(friend); setSearchQuery(''); setSearchOpen(false); }}>
                  <Avatar name={friend.name} color={friend.color} size={29} status={friend.status} /><span><strong>{friend.name}</strong><small>@{friend.handle}</small></span><MessageCircle size={14} />
                </button>
              ))}
              {!searchResults.channels.length && !searchResults.friends.length && <div className="search-results__empty"><Search size={22} /><strong>No worlds found</strong><span>Try another name or channel.</span></div>}
            </div>
          )}
        </div>

        <div className="app-topbar__actions">
          <button className="icon-button notification-button" onClick={() => notify('You’re all caught up. Nice work!')} aria-label="Notifications"><Bell size={19} /><i /></button>
          <button className="icon-button right-toggle" onClick={() => setRightOpen((open) => !open)} aria-label="Toggle party panel"><PanelRight size={19} /></button>
          <button className="topbar-avatar" onClick={() => setView('friends')}><Avatar name={user.name} color={5} size={34} status="online" /></button>
        </div>
      </header>

      {leftOpen && <button className="mobile-backdrop" onClick={() => setLeftOpen(false)} aria-label="Close sidebar" />}
      <aside className={`channel-sidebar ${leftOpen ? 'is-open' : ''}`}>
        <div className="channel-sidebar__mobile-head"><LogoMark size={30} /><strong>WryxHub</strong><button className="icon-button" onClick={() => setLeftOpen(false)}><X size={18} /></button></div>
        <button className="sidebar-quicklink" onClick={() => { setView('friends'); setLeftOpen(false); }}><Users size={18} /> Friends <span>3 online</span></button>
        <div className="channel-sidebar__scroll">
          <div className="sidebar-section">
            <div className="sidebar-section__title"><span>TEXT CHANNELS</span><button aria-label="Create channel" onClick={() => notify('Channel creator opened')}><Plus size={14} /></button></div>
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <button key={channel.id} className={`channel-link ${!activeDm && activeChannel === channel.id && view === 'chat' ? 'active' : ''}`} onClick={() => switchChannel(channel.id)}>
                  <Icon size={18} /><span>{channel.name}</span>{channel.id === 'general' && <i>3</i>}
                </button>
              );
            })}
          </div>

          <div className="sidebar-section">
            <div className="sidebar-section__title"><span>PARTY ROOMS</span><button aria-label="Create party" onClick={() => notify('Party creator opened')}><Plus size={14} /></button></div>
            <button className="voice-link" onClick={() => toggleParty(parties[0])}><Volume2 size={18} /><span>The Lobby</span><small>3</small></button>
            <div className="voice-link__users"><Avatar name="Maya Chen" color={0} size={22} /><Avatar name="Rin Fox" color={4} size={22} /><Avatar name="Sam Orbit" color={2} size={22} /><span>Maya, Rin & Sam</span></div>
            <button className="voice-link" onClick={() => toggleParty(parties[2])}><Volume2 size={18} /><span>Chill & chat</span><small>2</small></button>
          </div>

          <div className="sidebar-section sidebar-section--friends">
            <div className="sidebar-section__title"><span>DIRECT MESSAGES</span><button aria-label="New direct message" onClick={() => setView('friends')}><Plus size={14} /></button></div>
            {friends.slice(0, 5).map((friend) => (
              <button key={friend.id} className={`dm-link ${activeDm?.id === friend.id ? 'active' : ''}`} onClick={() => openDm(friend)}>
                <Avatar name={friend.name} color={friend.color} size={31} status={friend.status} />
                <span><strong>{friend.name}</strong><small>{friend.status === 'offline' ? 'Offline' : friend.activity}</small></span>
                {friend.id === 'maya' && <i>2</i>}
              </button>
            ))}
          </div>
        </div>
        <div className="voice-connected"><span><Radio size={15} /></span><div><strong>Voice connected</strong><small>The Lobby · Excellent</small></div><button onClick={() => notify('Voice settings opened')}><Settings size={15} /></button></div>
        <div className="current-user">
          <Avatar name={user.name} color={5} size={35} status="online" />
          <span><strong>{user.name}</strong><small>@{user.handle}</small></span>
          <button onClick={() => notify('Microphone muted')} aria-label="Mute microphone"><Mic size={16} /></button>
          <button onClick={() => notify('User settings opened')} aria-label="Settings"><Settings size={16} /></button>
        </div>
      </aside>

      <main className={`main-panel main-panel--${view}`}>
        {view === 'chat' && (
          <>
            <header className="conversation-header">
              <div className="conversation-header__identity">
                {activeDm ? <Avatar name={activeDm.name} color={activeDm.color} size={31} status={activeDm.status} /> : <Hash size={22} />}
                <div><strong>{conversationName}</strong><span>{conversationDescription}</span></div>
              </div>
              <div className="conversation-header__actions">
                {!activeDm && <><button className="icon-button" onClick={() => notify('Channel pinned')}><Pin size={18} /></button><button className="icon-button" onClick={() => setRightOpen(true)}><Users size={19} /></button></>}
                {activeDm && <><button className="icon-button" onClick={() => notify('Starting a voice call…')}><PhoneIcon /></button><button className="icon-button" onClick={() => notify('Starting a video call…')}><VideoIcon /></button></>}
                <button className="icon-button" onClick={() => notify('Conversation details opened')}><MoreHorizontal size={19} /></button>
              </div>
            </header>

            <div className="messages-scroll">
              <div className="conversation-intro">
                <span className="conversation-intro__icon">{activeDm ? <Avatar name={activeDm.name} color={activeDm.color} size={64} /> : <Hash size={34} />}</span>
                <h2>{activeDm ? activeDm.name : `Welcome to #${conversationName}`}</h2>
                <p>{activeDm ? `This is the beginning of your direct message history with ${activeDm.name}.` : `This is the start of the #${conversationName} channel. ${conversationDescription}.`}</p>
                {!activeDm && <button onClick={() => notify('Invite link copied')}><UserPlus size={15} /> Invite your people</button>}
              </div>
              <div className="date-divider"><span>Today</span></div>
              <div className="message-list">
                {currentMessages.map((message) => (
                  <article className={`message ${message.own ? 'message--own' : ''}`} key={message.id}>
                    <Avatar name={message.author} color={message.color} size={40} />
                    <div className="message__body">
                      <div className="message__meta"><strong>{message.author}</strong>{message.author === 'Maya Chen' && <BadgeCheck size={14} />}<span>{message.time}</span></div>
                      <p>{message.content}</p>
                      {message.attachment && (
                        <button className="attachment" onClick={() => notify(`Opening ${message.attachment.name}`)}>
                          <span className="attachment__icon">{message.attachment.name.endsWith('.fig') ? '✦' : <Music2 size={22} />}</span>
                          <span><strong>{message.attachment.name}</strong><small>{message.attachment.meta}</small></span>
                          <ArrowRight size={17} />
                        </button>
                      )}
                      {message.reactions && (
                        <div className="reactions">{message.reactions.map((reaction) => <button key={reaction.emoji} onClick={() => notify(`You reacted with ${reaction.emoji}`)}>{reaction.emoji} <span>{reaction.count}</span></button>)}<button className="reaction-add" onClick={() => notify('Pick a reaction')}><Smile size={14} /></button></div>
                      )}
                    </div>
                    <div className="message__hover-actions"><button onClick={() => notify('Pick a reaction')}><Smile size={16} /></button><button onClick={() => notify('Reply started')}><MessageCircle size={16} /></button><button><MoreHorizontal size={16} /></button></div>
                  </article>
                ))}
                <div ref={chatEndRef} />
              </div>
            </div>

            <div className="composer-wrap">
              <div className="typing-indicator"><span><i /><i /><i /></span><strong>Maya</strong> is typing…</div>
              <form className="composer" onSubmit={sendMessage}>
                <button type="button" className="composer__plus" onClick={() => notify('Upload picker opened')}><CirclePlus size={21} /></button>
                <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={`Message ${activeDm ? activeDm.name : `#${conversationName}`}`} aria-label="Message" />
                <div className="composer__actions"><button type="button" onClick={() => notify('GIF picker opened')}><Gift size={19} /></button><button type="button" onClick={() => notify('Emoji picker opened')}><Smile size={20} /></button><button className="composer__send" type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={17} /></button></div>
              </form>
            </div>
          </>
        )}

        {view === 'friends' && (
          <section className="friends-view">
            <header className="friends-view__header">
              <div><Users size={22} /><h1>Friends</h1><span>Your favorite people, all in one place.</span></div>
              <button className="button button--accent" onClick={() => notify('Friend request link copied')}><UserPlus size={17} /> Add friend</button>
            </header>
            <div className="friends-view__tools">
              <div className="friends-tabs"><button className={friendTab === 'online' ? 'active' : ''} onClick={() => setFriendTab('online')}>Online <i>4</i></button><button className={friendTab === 'all' ? 'active' : ''} onClick={() => setFriendTab('all')}>All</button><button className={friendTab === 'pending' ? 'active' : ''} onClick={() => setFriendTab('pending')}>Pending <i>2</i></button></div>
              <label><Search size={16} /><input value={friendQuery} onChange={(e) => setFriendQuery(e.target.value)} placeholder="Search friends" /></label>
            </div>
            <div className="friends-list">
              <div className="friends-list__label">{friendTab === 'online' ? 'ONLINE' : friendTab === 'all' ? 'ALL FRIENDS' : 'WAITING FOR A RESPONSE'} — {visibleFriends.length}</div>
              {visibleFriends.map((friend) => (
                <article className="friend-row" key={friend.id}>
                  <Avatar name={friend.name} color={friend.color} size={43} status={friend.status} />
                  <div><strong>{friend.name} <span>@{friend.handle}</span></strong><small>{friend.status === 'offline' ? 'Offline' : friend.activity}</small></div>
                  <span className={`friend-row__status friend-row__status--${friend.status}`}>{friend.status === 'dnd' ? 'Do not disturb' : friend.status}</span>
                  <button onClick={() => openDm(friend)} aria-label={`Message ${friend.name}`}><MessageCircle size={18} /></button>
                  <button onClick={() => notify(`${friend.name}’s profile opened`)} aria-label="More"><MoreHorizontal size={18} /></button>
                </article>
              ))}
              {!visibleFriends.length && <div className="empty-state"><Users size={34} /><h3>No one here… yet</h3><p>Try another search or invite someone new.</p></div>}
            </div>
            <div className="friends-view__invite"><Sparkles size={22} /><div><strong>Good things are better together.</strong><span>Invite a friend and make this place yours.</span></div><button onClick={() => notify('Invite link copied')}>Copy invite link <ArrowRight size={15} /></button></div>
          </section>
        )}

        {view === 'discover' && (
          <section className="discover-view">
            <div className="discover-hero"><span><Compass size={15} /> EXPLORE THE WRYXVERSE</span><h1>Find your next<br /><em>favorite world.</em></h1><p>Communities for every version of you. Come curious, leave belonging.</p><label><Search size={19} /><input placeholder="Search communities, interests, vibes…" onChange={(e) => e.target.value && setSearchQuery(e.target.value)} /></label></div>
            <div className="discover-content"><div className="discover-content__heading"><h2>Worlds worth wandering into</h2><button onClick={() => notify('Showing all worlds')}>View all <ArrowRight size={15} /></button></div>
              <div className="world-grid">{discoverWorlds.map((world) => <article className={`world-card world-card--${world.color}`} key={world.name}><div className="world-card__art"><span>{world.icon}</span><i><Sparkles size={15} /></i></div><div className="world-card__body"><div className="world-card__symbol">{world.icon}</div><h3>{world.name}</h3><p>{world.category}</p><div className="world-card__meta"><span><i /> {world.online} online</span><span>{world.members} members</span></div><button onClick={() => notify(`Welcome to ${world.name}!`)}>Explore world <ArrowRight size={15} /></button></div></article>)}</div>
            </div>
          </section>
        )}
      </main>

      {rightOpen && <button className="right-backdrop" onClick={() => setRightOpen(false)} aria-label="Close parties" />}
      <aside className={`right-sidebar ${rightOpen ? 'is-open' : ''}`}>
        <div className="right-sidebar__head"><div><Sparkles size={17} /><strong>Happening now</strong></div><span className="live-pill"><i /> LIVE</span><button className="icon-button right-sidebar__close" onClick={() => setRightOpen(false)}><X size={18} /></button></div>
        <div className="right-sidebar__scroll">
          <section className="party-section">
            <div className="right-section-title"><span>OPEN PARTIES</span><button onClick={() => notify('Party creator opened')}><Plus size={14} /></button></div>
            {parties.map((party) => {
              const Icon = party.icon;
              const joined = joinedParties.includes(party.id);
              return (
                <article className={`party-card party-card--${party.color}`} key={party.id}>
                  <div className="party-card__top"><span className="party-card__icon"><Icon size={19} /></span><div><strong>{party.name}</strong><small>{party.detail}</small></div><i>{joined && <span className="sound-bars"><i /><i /><i /></span>}</i></div>
                  <div className="party-card__bottom"><div className="party-card__people"><div className="avatar-stack avatar-stack--small">{party.listeners.map((name, index) => <Avatar key={name} name={name} color={friends.find((f) => f.name === name)?.color || index} size={25} />)}</div><span>{party.count + (joined && party.id !== 'design' ? 1 : 0)} in orbit</span></div><button className={joined ? 'joined' : ''} onClick={() => toggleParty(party)}>{joined ? <><Check size={13} /> Joined</> : <>Join <ArrowRight size={13} /></>}</button></div>
                </article>
              );
            })}
          </section>

          <section className="event-card">
            <div className="event-card__head"><span>FEATURED EVENT</span><Zap size={15} /></div>
            <div className="event-card__art"><span className="event-card__planet" /><Sparkles className="event-card__sparkle" size={20} /><small>FRI 05 DEC · 10 PM</small></div>
            <h3>Neon Nights: Community Jam</h3>
            <p>Music, mini-games & a little beautiful chaos.</p>
            <div><span><Users size={14} /> 184 interested</span><button onClick={() => notify('You’re on the list. See you there!')}><Heart size={15} /> Interested</button></div>
          </section>

          <section className="active-friends">
            <div className="right-section-title"><span>ACTIVE NOW</span><button onClick={() => setView('friends')}>See all</button></div>
            {friends.filter((friend) => ['online', 'idle'].includes(friend.status)).slice(0, 3).map((friend) => (
              <button className="active-friend" key={friend.id} onClick={() => openDm(friend)}>
                <Avatar name={friend.name} color={friend.color} size={35} status={friend.status} />
                <span><strong>{friend.name}</strong><small>{friend.activity}</small></span>
                <MessageCircle size={15} />
              </button>
            ))}
          </section>
          <div className="safety-note"><ShieldCheck size={16} /><span><strong>Your space, protected</strong><small>Privacy controls and good vibes, built in.</small></span></div>
        </div>
      </aside>

      {toast && <div className="toast"><span><Sparkles size={16} /></span>{toast}<button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  );
}

function PhoneIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.19a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" /></svg>;
}

function VideoIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 10 6-3v10l-6-3" /><rect x="2" y="5" width="14" height="14" rx="3" /></svg>;
}
