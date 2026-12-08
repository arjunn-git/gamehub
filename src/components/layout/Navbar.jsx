import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, User, LogOut, Library } from 'lucide-react';
import { scrollToSection } from '../../hooks/useSmoothScroll';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { label: 'Discover', to: '/' },
  { label: 'Games', to: '/games' },
  { label: 'Multiplayer', to: '/multiplayer' },
  { label: 'PC Downloads', to: '/pc-downloads' },
  { label: 'Cloud Gaming', to: '/cloud-gaming' },
  { label: 'Library', to: '/library' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const handleLogout = async () => {
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    await signOut();
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (link) => {
    setMobileMenuOpen(false);
    if (link.hash && location.pathname === '/') {
      scrollToSection(link.hash);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 transition-all duration-500 ease-out">
      <div className="max-w-7xl mx-auto">
        <nav
          aria-label="Primary"
          className={`relative flex items-center justify-between px-4 sm:px-7 py-3 rounded-full transition-all duration-500 ${
            scrolled
              ? 'bg-hub-950/80 backdrop-blur-2xl border border-white/10 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]'
              : 'bg-hub-950/35 backdrop-blur-md border border-white/5'
          }`}
        >
          {/* Brand Identity */}
          <Link
            to="/"
            onClick={() => handleLinkClick({ to: '/', hash: '#discover' })}
            className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-full pr-2"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 overflow-hidden group-hover:border-electric-cyan/60 transition-colors duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-electric-cyan/25 to-electric-violet/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative font-display font-black text-[11px] tracking-tighter text-white">
                GH
              </span>
            </div>
            <span className="font-display font-extrabold text-sm sm:text-base tracking-[0.2em] text-white whitespace-nowrap">
              GAME<span className="text-electric-cyan">HUB</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => handleLinkClick(link)}
                  className={`group relative py-1 text-xs font-sans font-medium tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm ${
                    isActive ? 'text-white' : 'text-hub-200/80 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-electric-cyan to-electric-violet transition-all duration-300 ease-out ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 hover:border-electric-cyan/60 transition-colors"
                  aria-label="Account menu"
                >
                  <div className="w-6 h-6 rounded-full bg-electric-cyan/20 flex items-center justify-center overflow-hidden">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-electric-cyan" />
                    )}
                  </div>
                  <span className="hidden sm:inline text-xs font-sans font-semibold text-white max-w-[100px] truncate">
                    {profile?.username || user.email?.split('@')[0]}
                  </span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-hub-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-2 space-y-1 z-50">
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-sans text-hub-200 hover:text-white hover:bg-white/[0.06]"
                    >
                      <User className="w-3.5 h-3.5 text-electric-cyan" /> Profile
                    </Link>
                    <Link
                      to="/library"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-sans text-hub-200 hover:text-white hover:bg-white/[0.06]"
                    >
                      <Library className="w-3.5 h-3.5 text-electric-violet" /> My Library
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-sans text-rose-300 hover:bg-rose-500/10"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-sans font-semibold tracking-wider uppercase text-hub-950 bg-white hover:bg-electric-cyan active:scale-[0.98] transition-all duration-300 group whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <span>Login</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}

            {/* Mobile/Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-hub-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile/Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-5 rounded-2xl bg-hub-950/95 backdrop-blur-2xl border border-white/10 shadow-2xl">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => handleLinkClick(link)}
                  className="flex items-center justify-between py-2.5 text-sm font-sans font-medium tracking-wider uppercase text-hub-200 hover:text-white border-b border-white/5 last:border-b-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-electric-cyan opacity-80" />
                </Link>
              ))}
              <Link
                to="/games"
                onClick={() => setMobileMenuOpen(false)}
                className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-sans font-semibold tracking-wider uppercase text-hub-950 bg-white hover:bg-electric-cyan transition-colors"
              >
                <span>Play Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
