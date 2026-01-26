import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, 
  Users, 
  Coffee, 
  Image as ImageIcon, 
  Play, 
  ExternalLink, 
  Instagram, 
  Youtube, 
  Twitter,
  Mail, 
  ChevronRight, 
  ChevronLeft,
  Heart,
  Sparkles,
  Map,
  Compass,
  ArrowLeft,
  Briefcase,
  History,
  Info,
  Newspaper,
  ShoppingBag,
  Video,
  Box,
  Sword,
  MessageSquare,
  Repeat,
  Coins,
  Lock,
  Send,
  User,
  Globe,
  Library
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const carouselRef = useRef(null);
  const supportRef = useRef(null);

  /**
   * VERIFIED DIRECT IMAGE URLS
   */
  const gameAssets = [
    { url: "https://i.imgur.com/VDKd5Hw.png", title: "Main Cast Lineup" },
    { url: "https://i.imgur.com/gn1TrHG.gif", title: "Idle Animations" },
    { url: "https://i.imgur.com/qlzEpvy.gif", title: "Jump Mechanics" },
    { url: "https://i.imgur.com/9XLlLPy.gif", title: "Looting System" },
    { url: "https://i.imgur.com/MM9maRX.gif", title: "Combat Dash" }
  ];

  const team = [
    { name: "Erik Kitaev", role: "CEO, Founder & Team Leader", avatar: "👑" },
    { name: "Classifield", role: "Lead Game Developer", avatar: "⚙️" },
    { name: "VeskMechanic", role: "Lead Game Developer", avatar: "🛠️" },
    { name: "Monsterhunter583", role: "Tile Set Artist", avatar: "🎨" },
    { name: "Tchaykovsky No", role: "Character Artist", avatar: "🖌️" },
    { name: "Mark Douglas S", role: "Main Voice Actor", avatar: "🎙️" },
    { name: "Katie Otten", role: "Voice Actor", avatar: "🎭" },
    { name: "Josef Boon", role: "Voice Actor", avatar: "🎤" },
    { name: "Rolo", role: "Game Designer", avatar: "📝" },
    { name: "Ricardo", role: "Musician", avatar: "🎵" },
    { name: "Oclyn", role: "Musician", avatar: "🎻" },
    { name: "Operate_EX", role: "Game Dev & Designer", avatar: "🔋" },
    { name: "Sita Daboo", role: "Game Developer", avatar: "👾" },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (carouselRef.current) observer.observe(carouselRef.current);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    let timer;
    if (view === 'home' && isIntersecting) {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % gameAssets.length);
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [view, isIntersecting]);

  const scrollToSupport = () => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => supportRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      supportRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const Logo = ({ className = "w-10 h-10", isHero = false }) => (
    <div className={`${className} flex items-center justify-center relative`}>
      <img 
        src="https://i.imgur.com/9p3WjfD.png" 
        alt="Stoneheart Games" 
        className={`${isHero ? 'w-full h-auto' : 'w-full h-full'} object-contain`}
        style={{ imageRendering: 'pixelated' }}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    </div>
  );

  const Navbar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#fdfcf8]/95 backdrop-blur-md py-3 shadow-sm border-b border-[#e9e4d1]' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
          <Logo className="w-16 h-8 md:w-20 md:h-10" />
          <span className="text-xl font-black tracking-tight text-[#4a3f35] group-hover:text-[#8b5e3c] transition-colors uppercase italic">Stoneheart</span>
        </div>
        <div className="hidden md:flex gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-[#8c8273]">
          <button onClick={() => setView('home')} className="hover:text-[#8b5e3c] transition-colors">Studio</button>
          <button onClick={() => setView('careers')} className="hover:text-[#8b5e3c] transition-colors">Careers</button>
          <button onClick={() => setView('news')} className="hover:text-[#8b5e3c] transition-colors">News</button>
          <button onClick={() => setView('contact')} className="hover:text-[#8b5e3c] transition-colors">Contact</button>
        </div>
      </div>
    </nav>
  );

  const HomeView = () => (
    <>
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 bg-[#fdfcf8] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8b5e3c 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="mb-8 transition-transform duration-700 hover:rotate-1 hover:scale-105 w-full max-w-[280px] md:max-w-[400px]">
            <Logo className="w-full h-auto drop-shadow-[0_15px_30px_rgba(139,94,60,0.2)]" isHero={true} />
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-[#4a3f35] tracking-tighter mb-8 leading-[0.9] italic">
            Warm Hearts. <br />
            <span className="text-[#8b5e3c]">Handmade Pixels.</span>
          </h1>
          <p className="text-xl text-[#8c8273] max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            A small team of 13 crafting cozy 2D adventures in the Godot Engine. Grab a coffee, stay a while.
          </p>
          <button onClick={() => setView('games')} className="px-10 py-5 bg-[#4a3f35] text-[#fdfcf8] rounded-2xl font-bold uppercase tracking-widest hover:bg-[#8b5e3c] transition-all flex items-center gap-3 shadow-2xl hover:-translate-y-1 active:scale-95">
            Browse our world <Gamepad2 size={20} />
          </button>
        </div>
      </section>

      {/* Featured Game Teaser */}
      <section className="py-24 px-6 bg-[#f4f1e6]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-12">
            <div className="w-16 h-1 bg-[#8b5e3c]/20 mb-4 rounded-full"></div>
            <h2 className="text-3xl font-black text-[#4a3f35] uppercase italic tracking-tighter">In Development</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center bg-[#fdfcf8] p-4 md:p-10 rounded-[3rem] border border-[#e9e4d1] shadow-2xl">
            <div ref={carouselRef} className="relative group rounded-[2.5rem] overflow-hidden aspect-video bg-[#ece9d8] border-4 border-[#e9e4d1] shadow-inner">
              <div className="w-full h-full relative">
                {gameAssets.map((asset, index) => (
                  <div key={index} className={`absolute inset-0 transition-all duration-700 ease-in-out flex items-center justify-center ${index === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'}`}>
                    <img src={asset.url} alt={asset.title} className="w-full h-full object-contain p-6 select-none" style={{ imageRendering: 'pixelated' }} />
                    <div className="absolute bottom-6 left-6 bg-[#4a3f35]/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 shadow-xl">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">{asset.title}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setCurrentSlide((prev) => (prev === 0 ? gameAssets.length - 1 : prev - 1))} className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/95 shadow-xl flex items-center justify-center text-[#4a3f35] hover:bg-[#8b5e3c] hover:text-white transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-90"><ChevronLeft size={24} /></button>
              <button onClick={() => setCurrentSlide((prev) => (prev + 1) % gameAssets.length)} className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/95 shadow-xl flex items-center justify-center text-[#4a3f35] hover:bg-[#8b5e3c] hover:text-white transition-all opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-90"><ChevronRight size={24} /></button>
            </div>

            <div className="px-4">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-[#8b5e3c]/10 text-[#8b5e3c] rounded-full text-[10px] font-black uppercase tracking-widest border border-[#8b5e3c]/20">Coming 2026</span>
                <span className="text-[#8c8273] text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><Map size={14}/> Action RPG</span>
              </div>
              <h2 className="text-6xl font-black text-[#4a3f35] mb-6 italic tracking-tight leading-none">Re-Ignite</h2>
              <p className="text-[#8c8273] text-lg mb-8 leading-relaxed font-medium">A journey for truth in a world fractured by deceit. Will you serve the throne—or your conscience?</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => setView('re-ignite')} className="flex-1 px-8 py-5 bg-[#8b5e3c] text-white rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#4a3f35] transition-all shadow-xl active:scale-95">Explore Game <Sparkles size={18} /></button>
                <a href="https://www.youtube.com/playlist?list=PLDKnMMqa0PfbUOMscKJ-cJSYOIJdj2exB" target="_blank" rel="noopener noreferrer" className="flex-1 px-8 py-5 bg-[#f4f1e6] text-[#4a3f35] border border-[#e9e4d1] rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all active:scale-95">Video Devlogs <Video size={18} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section ref={supportRef} className="py-24 px-6 bg-[#fdfcf8] relative overflow-hidden">
        <div className="max-w-5xl mx-auto bg-[#8b5e3c] rounded-[3.5rem] p-12 md:p-16 relative shadow-2xl border-b-8 border-[#6b4429] flex flex-col items-center text-center">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none"><Coffee size={180} className="text-white" /></div>
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-8 shadow-inner"><Coffee size={40} className="text-white" /></div>
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter mb-6 leading-tight">Support the Development</h2>
          <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mb-12">Every penny helps us cover Steam fees and support our 13 makers.</p>
          <a href="https://ko-fi.com/stoneheartgames" target="_blank" rel="noopener noreferrer" className="group px-12 py-6 bg-white text-[#8b5e3c] rounded-2xl font-black uppercase tracking-[0.2em] text-sm flex items-center gap-3 hover:bg-[#4a3f35] hover:text-white transition-all shadow-2xl active:scale-95">Donate a Coffee <Coffee size={20} className="group-hover:rotate-12 transition-transform" /></a>
        </div>
      </section>

      {/* The 13 Makers */}
      <section className="py-24 px-6 bg-[#fdfcf8]">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-black text-[#4a3f35] italic uppercase tracking-tighter">The 13 Makers</h2>
          <p className="text-[#8c8273] font-bold mt-2 uppercase tracking-[0.2em] text-[10px]">Handcrafted by the Stoneheart Team</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-12 gap-y-16">
          {team.map((m, i) => (
            <div key={i} className="group flex flex-col items-center">
              <div className="w-24 h-24 bg-[#f4f1e6] rounded-[2rem] border-2 border-transparent group-hover:border-[#8b5e3c] flex items-center justify-center text-3xl mb-6 transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105 shadow-sm group-hover:shadow-xl group-hover:bg-white overflow-hidden">{m.avatar}</div>
              <p className="font-black text-[#4a3f35] text-center text-sm mb-1 group-hover:text-[#8b5e3c] transition-colors leading-tight">{m.name}</p>
              <p className="text-[9px] font-black text-[#8c8273] text-center uppercase tracking-widest leading-tight opacity-70 px-2">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Link Hub */}
      <section className="py-24 px-6 bg-[#f4f1e6] border-t border-[#e9e4d1]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#4a3f35] italic uppercase tracking-tighter">Link Hub</h2>
            <p className="text-[#8c8273] font-bold mt-2 uppercase tracking-[0.2em] text-[10px]">Everything Stoneheart in one place</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { id: 'careers', icon: <Briefcase size={20}/>, label: "Careers", desc: "Join the Stoneheart crew" },
              { id: 'history', icon: <History size={20}/>, label: "Our History", desc: "From pixels to worlds" },
              { id: 'ceo', icon: <User size={20}/>, label: "Our CEO", desc: "A word from Erik Kitaev" },
              { id: 'games', icon: <Gamepad2 size={20}/>, label: "All Games", desc: "Explore our full catalog" },
              { id: 're-ignite', icon: <Sword size={20}/>, label: "Re-Ignite", desc: "Dedicated game page" },
              { id: 'contact', icon: <Mail size={20}/>, label: "Press Kit", desc: "Assets for media" }
            ].map((link) => (
              <button 
                key={link.id} 
                onClick={() => setView(link.id)}
                className="group flex items-center gap-6 p-6 bg-[#fdfcf8] rounded-[2rem] border border-[#e9e4d1] hover:border-[#8b5e3c] hover:shadow-xl transition-all text-left"
              >
                <div className="w-14 h-14 bg-[#f4f1e6] rounded-2xl flex items-center justify-center text-[#8b5e3c] group-hover:bg-[#8b5e3c] group-hover:text-white transition-colors">
                  {link.icon}
                </div>
                <div>
                  <p className="font-black text-[#4a3f35] uppercase tracking-widest text-xs mb-1 group-hover:text-[#8b5e3c] transition-colors">{link.label}</p>
                  <p className="text-[#8c8273] text-[10px] font-bold uppercase tracking-tight opacity-70">{link.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const PageWrapper = ({ title, subtitle, children }) => (
    <div className="pt-40 pb-32 px-6 min-h-screen bg-[#fdfcf8]">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => setView('home')} className="flex items-center gap-2 text-[#8b5e3c] font-black uppercase tracking-widest text-xs mb-12 hover:-translate-x-1 transition-all">
          <ArrowLeft size={16} /> Back to Studio
        </button>
        <h1 className="text-6xl font-black text-[#4a3f35] italic tracking-tighter mb-4 leading-none">{title}</h1>
        <p className="text-[#8c8273] text-xl font-medium mb-16">{subtitle}</p>
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-[#4a3f35] selection:bg-[#8b5e3c] selection:text-white font-sans">
      <Navbar />
      {view === 'home' && <HomeView />}
      {view === 'careers' && (
        <PageWrapper title="Careers" subtitle="Our team is currently full, but we're always listening.">
          <div className="p-12 bg-[#f4f1e6] rounded-[3rem] border border-[#e9e4d1] text-center shadow-xl">
             <div className="w-20 h-20 bg-[#8b5e3c]/10 rounded-full flex items-center justify-center mx-auto mb-8"><Briefcase size={32} className="text-[#8b5e3c]" /></div>
             <h3 className="text-3xl font-black text-[#4a3f35] mb-6 italic">No current openings</h3>
             <p className="text-[#8c8273] text-lg max-w-xl mx-auto mb-10 font-medium">Extraordinary talent shouldn't stay hidden. Send a general submission to stoneheartgames@outlook.com</p>
          </div>
        </PageWrapper>
      )}
      {view === 'history' && (
        <PageWrapper title="Our History" subtitle="The pixels that paved the way.">
          <div className="space-y-12">
            {[
              { 
                year: "2025", 
                title: "The Foundation", 
                text: "Stoneheart Games is founded by Erik Kitaev. Starts as a few posts on Reddit and Discord, and people come." 
              },
              { 
                year: "2026", 
                title: "The First Adventure", 
                text: "Stoneheart's First game will be released: Re-Ignite." 
              }
            ].map((milestone, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="font-black text-4xl text-[#8b5e3c]/30 group-hover:text-[#8b5e3c] transition-colors">{milestone.year}</div>
                <div className="pt-2">
                  <h4 className="text-2xl font-black text-[#4a3f35] mb-2 italic uppercase">{milestone.title}</h4>
                  <p className="text-[#8c8273] text-lg leading-relaxed">{milestone.text}</p>
                </div>
              </div>
            ))}
          </div>
        </PageWrapper>
      )}
      {view === 'ceo' && (
        <PageWrapper title="Our CEO" subtitle="A word from Erik Kitaev.">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-64 h-64 bg-[#f4f1e6] rounded-[3rem] border-4 border-[#e9e4d1] flex items-center justify-center text-8xl shadow-2xl overflow-hidden">👑</div>
            <div className="flex-1">
              <h3 className="text-3xl font-black text-[#4a3f35] mb-6 italic uppercase tracking-tighter">Building Worlds, One Pixel at a Time</h3>
              <p className="text-[#8c8273] text-xl leading-relaxed mb-6 italic">"Hey! I'm Erik Kitaev. I'm the CEO of Stoneheart Games but also a YouTuber and Writer. I have founded Stoneheart Games with one purpose: make games people love. I was always obsessed with games: and I got the idea to try making my own. So here I am, as the CEO of an indie game development studio!"</p>
              <div className="flex items-center gap-4">
                <p className="text-[#4a3f35] font-black uppercase tracking-widest">- Erik Kitaev, Founder</p>
                <div className="flex gap-3">
                  <a href="https://youtube.com" target="_blank" className="p-2 bg-[#8b5e3c]/10 rounded-full text-[#8b5e3c] hover:bg-[#8b5e3c] hover:text-white transition-all"><Youtube size={16} /></a>
                  <a href="https://x.com" target="_blank" className="p-2 bg-[#8b5e3c]/10 rounded-full text-[#8b5e3c] hover:bg-[#8b5e3c] hover:text-white transition-all"><Twitter size={16} /></a>
                </div>
              </div>
            </div>
          </div>
        </PageWrapper>
      )}
      {view === 're-ignite' && (
        <PageWrapper title="Re-Ignite" subtitle="Loyalty, betrayal, and the quest for truth.">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-video bg-[#ece9d8] rounded-[2rem] border-4 border-[#e9e4d1] overflow-hidden flex items-center justify-center">
              <img src="https://i.imgur.com/VDKd5Hw.png" className="w-full h-auto" />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-4 uppercase italic">Project Overview</h3>
              <p className="text-[#8c8273] mb-8 leading-relaxed">Re-Ignite is a high-fidelity 2D Action RPG set in a fractured kingdom. Featuring dynamic lighting, hand-drawn frame-by-frame animations, and a branching narrative that reacts to your moral choices.</p>
              <button onClick={scrollToSupport} className="w-full py-5 bg-[#8b5e3c] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[#4a3f35] transition-all">Support the Project</button>
            </div>
          </div>
        </PageWrapper>
      )}
      {view === 'games' && (
        <PageWrapper title="All Games" subtitle="Explore the Stoneheart catalog.">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-[#f4f1e6] rounded-[2.5rem] border border-[#e9e4d1] group hover:border-[#8b5e3c] transition-all cursor-pointer" onClick={() => setView('re-ignite')}>
              <div className="w-full aspect-video bg-[#fdfcf8] rounded-2xl mb-6 overflow-hidden flex items-center justify-center">
                <img src="https://i.imgur.com/gn1TrHG.gif" className="h-32 w-auto" style={{imageRendering:'pixelated'}} />
              </div>
              <h3 className="text-2xl font-black mb-2 italic">RE-IGNITE</h3>
              <p className="text-[#8c8273] text-sm uppercase font-bold tracking-widest">Action RPG • In Development</p>
            </div>
            <div className="p-8 bg-[#f4f1e6] rounded-[2.5rem] border border-[#e9e4d1] opacity-50 flex flex-col items-center justify-center text-center">
              <Box size={40} className="text-[#8c8273] mb-4" />
              <h3 className="text-xl font-black italic">TOP SECRET</h3>
              <p className="text-[#8c8273] text-[10px] uppercase font-bold tracking-widest">Unannounced Project</p>
            </div>
          </div>
        </PageWrapper>
      )}
      {view === 'news' && (
        <PageWrapper title="Studio News" subtitle="The latest updates from the Stoneheart campfire.">
           <div className="p-12 bg-[#f4f1e6] rounded-[3rem] border border-[#e9e4d1] text-center"><Newspaper size={48} className="text-[#8b5e3c] mx-auto mb-6" /><p className="text-[#8c8273] font-bold uppercase tracking-widest">Devlogs coming soon...</p></div>
        </PageWrapper>
      )}
      {view === 'contact' && (
        <PageWrapper title="Say Hello" subtitle="Want to collaborate or just chat?">
           <div className="bg-[#f4f1e6] p-10 rounded-[3rem] border border-[#e9e4d1] max-w-2xl mx-auto shadow-xl">
               <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Your Name" className="w-full p-4 rounded-2xl bg-[#fdfcf8] border border-[#e9e4d1] outline-none font-bold focus:border-[#8b5e3c] transition-all" />
                    <input placeholder="Email" className="w-full p-4 rounded-2xl bg-[#fdfcf8] border border-[#e9e4d1] outline-none font-bold focus:border-[#8b5e3c] transition-all" />
                  </div>
                  <textarea placeholder="Tell us something wonderful..." rows="5" className="w-full p-4 rounded-2xl bg-[#fdfcf8] border border-[#e9e4d1] outline-none font-bold resize-none focus:border-[#8b5e3c] transition-all"></textarea>
                  <button className="w-full py-5 bg-[#8b5e3c] text-white rounded-2xl font-bold uppercase tracking-widest active:scale-95 shadow-lg flex items-center justify-center gap-3">Send Message <Send size={18} /></button>
               </div>
            </div>
        </PageWrapper>
      )}

      <footer className="bg-[#f4f1e6] py-20 px-6 border-t border-[#e9e4d1]">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
          <Logo className="w-16 h-8" />
          <p className="text-[#8c8273] text-[10px] font-bold uppercase tracking-[0.3em]">© 2025 Stoneheart Games</p>
          <div className="flex gap-6 mt-4">
             <a href="https://x.com" target="_blank" className="text-[#8c8273] hover:text-[#8b5e3c] transition-colors"><Twitter size={20} /></a>
             <a href="https://youtube.com" target="_blank" className="text-[#8c8273] hover:text-[#8b5e3c] transition-colors"><Youtube size={20} /></a>
             <a href="https://instagram.com" target="_blank" className="text-[#8c8273] hover:text-[#8b5e3c] transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
