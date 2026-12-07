import React from 'react';
import { 
  BookOpen, 
  Home, 
  BookMarked, 
  Sparkles, 
  Trophy, 
  User, 
  PlusCircle, 
  ShieldCheck,
  Search,
  Bell,
  Menu,
  X,
  Share2,
  QrCode
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: 'feed' | 'catalog' | 'gallery' | 'challenges' | 'profile';
  setActiveTab: (tab: 'feed' | 'catalog' | 'gallery' | 'challenges' | 'profile') => void;
  currentUser: UserProfile;
  toggleUserRole: () => void;
  onOpenUpload: () => void;
  onOpenShare: () => void;
  unreadCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  toggleUserRole,
  onOpenUpload,
  onOpenShare,
  unreadCount = 3,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'feed', label: 'Beranda', icon: Home },
    { id: 'catalog', label: 'Katalog Buku', icon: BookMarked },
    { id: 'gallery', label: 'Galeri Karya', icon: Sparkles },
    { id: 'challenges', label: 'Tantangan Baca', icon: Trophy },
    { id: 'profile', label: 'Profil Saya', icon: User },
  ] as const;

  return (
    <>
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo Brand */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => setActiveTab('feed')}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
                    Literasi<span className="text-amber-500">Kita</span>
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                    Sekolah
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium hidden sm:block">
                  Perpustakaan Lentera Ilmu SMP Harapan Bangsa
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-sky-50 text-sky-700 shadow-xs ring-1 ring-sky-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600 stroke-[2.4]' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Actions: Share + Upload CTA + Role Switcher + Profile */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Share to Students Button */}
              <button
                onClick={onOpenShare}
                title="Bagikan Tautan Web & QR Code ke Siswa"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors"
              >
                <QrCode className="w-4 h-4 text-sky-600" />
                <span className="hidden sm:inline">Bagikan ke Siswa</span>
              </button>

              {/* Role Switcher Pill (Bisa beralih Siswa / Pustakawan) */}
              <button
                onClick={toggleUserRole}
                title="Klik untuk beralih mode Siswa / Pustakawan"
                className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  currentUser.role === 'librarian'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                {currentUser.role === 'librarian' ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Mode: Pustakawan</span>
                  </>
                ) : (
                  <>
                    <User className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Mode: Siswa (8B)</span>
                  </>
                )}
                <span className="text-[10px] opacity-60 underline ml-0.5">Ubah</span>
              </button>

              {/* Upload CTA Button */}
              <button
                onClick={onOpenUpload}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md shadow-amber-500/25 hover:shadow-lg hover:shadow-amber-500/35 active:scale-95 transition-all text-xs sm:text-sm"
              >
                <PlusCircle className="w-4 h-4 text-slate-950 stroke-[2.5]" />
                <span className="hidden xs:inline">Unggah Karya</span>
                <span className="xs:hidden">Unggah</span>
              </button>

              {/* Profile Avatar / Trigger */}
              <button
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors"
                title="Buka Profil"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-sky-500/40"
                />
                <span className="hidden xl:inline text-xs font-bold text-slate-700 max-w-[90px] truncate">
                  {currentUser.name.split(' ')[0]}
                </span>
                <span className="hidden sm:inline-block bg-sky-100 text-sky-800 font-extrabold text-[10px] px-1.5 py-0.5 rounded-full">
                  {currentUser.points} XP
                </span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-4 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-xs text-slate-500 font-medium">Beralih Akun:</span>
              <button
                onClick={() => {
                  toggleUserRole();
                }}
                className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${
                  currentUser.role === 'librarian'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                }`}
              >
                {currentUser.role === 'librarian' ? '👩‍🏫 Pustakawan' : '🎒 Siswa (Alya)'} - Ubah
              </button>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar (App-like experience) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-3 flex items-center justify-around shadow-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
                isActive ? 'text-sky-600 font-bold scale-105' : 'text-slate-400 font-medium hover:text-slate-600'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px] mt-0.5">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
