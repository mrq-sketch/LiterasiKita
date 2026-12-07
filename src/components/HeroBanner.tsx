import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  Award, 
  Users, 
  ArrowRight,
  Flame,
  Search
} from 'lucide-react';
import { schoolStats } from '../data/mockData';

interface HeroBannerProps {
  onOpenUpload: () => void;
  onExploreCatalog: () => void;
  onSearchSubmit?: (query: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenUpload,
  onExploreCatalog,
  onSearchSubmit,
}) => {
  const [searchInput, setSearchInput] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchInput);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white shadow-xl mb-8 p-6 sm:p-8 lg:p-10 border border-sky-900/40">
      {/* Decorative background glow & shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Slogan & CTAs */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-bold tracking-wide">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
            <span>Gerakan Literasi Sekolah Masa Kini</span>
            <span className="text-white/40">•</span>
            <span className="text-sky-200">Bulan Bahasa & Literasi</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight sm:leading-[1.15]">
            Baca Bukunya, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">Ekspresikan Karyamu</span>, & Inspirasi Temanmu!
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Perpustakaan bukan lagi tempat hening yang membosankan. Di sini kamu bisa membagikan poster buatanmu, reels ulasan seru, puisi, hingga podcast tentang buku-buku keren favoritmu!
          </p>

          {/* Quick Search bar */}
          <form onSubmit={handleSearch} className="max-w-lg relative flex items-center pt-1">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari judul buku, penulis, atau karya teman (cth: Tere Liye)..."
                className="w-full bg-white/10 border border-white/20 focus:border-amber-400 focus:bg-white/15 text-white placeholder-slate-400 text-xs sm:text-sm rounded-xl pl-10 pr-24 py-2.5 sm:py-3 transition-all outline-hidden backdrop-blur-sm"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-all"
              >
                Cari
              </button>
            </div>
          </form>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Unggah Karyamu Sekarang</span>
            </button>

            <button
              onClick={onExploreCatalog}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm active:scale-95 transition-all"
            >
              <BookOpen className="w-4 h-4 text-sky-300" />
              <span>Jelajahi Koleksi Buku</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          </div>
        </div>

        {/* Right Column: Live Statistics Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 hover:bg-white/15 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {schoolStats.totalBooksReadMonth.toLocaleString('id-ID')}
            </div>
            <div className="text-xs text-sky-200/80 font-medium mt-1">
              Buku Dibaca Bulan Ini
            </div>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mt-2">
              <TrendingUp className="w-3 h-3" />
              <span>+18% dari bulan lalu</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 hover:bg-white/15 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 tracking-tight">
              {schoolStats.totalWorksUploaded.toLocaleString('id-ID')}
            </div>
            <div className="text-xs text-amber-100/80 font-medium mt-1">
              Karya Kreatif Siswa
            </div>
            <div className="text-[10px] text-amber-300/80 font-semibold mt-2">
              Poster, Reels & Podcast
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 hover:bg-white/15 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {schoolStats.activeStudents.toLocaleString('id-ID')}
            </div>
            <div className="text-xs text-emerald-200/80 font-medium mt-1">
              Siswa Literat Aktif
            </div>
            <div className="text-[10px] text-emerald-300/80 font-semibold mt-2">
              Kelas 7, 8, dan 9
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 hover:bg-white/15 transition-all group">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {schoolStats.totalLibraryBooks.toLocaleString('id-ID')}
            </div>
            <div className="text-xs text-purple-200/80 font-medium mt-1">
              Koleksi Buku di Rak
            </div>
            <div className="text-[10px] text-purple-300/80 font-semibold mt-2">
              Siap Dipinjam Siswa
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
