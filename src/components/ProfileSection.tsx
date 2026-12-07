import React, { useState } from 'react';
import { 
  Award, 
  BookOpen, 
  Sparkles, 
  Trophy, 
  Clock, 
  Bookmark, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { UserProfile, StudentPost, Book, Badge } from '../types';

interface ProfileSectionProps {
  currentUser: UserProfile;
  userPosts: StudentPost[];
  savedPosts: StudentPost[];
  onOpenUpload: () => void;
  onSelectPost: (post: StudentPost) => void;
  onReturnBook?: (recordId: string) => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  currentUser,
  userPosts,
  savedPosts,
  onOpenUpload,
  onSelectPost,
  onReturnBook,
}) => {
  const [activeTab, setActiveTab] = useState<'works' | 'borrowed' | 'badges' | 'saved'>('works');

  const currentLevel = Math.floor(currentUser.points / 150) + 1;
  const nextLevelXp = currentLevel * 150;
  const currentLevelProgress = Math.min(100, Math.round(((currentUser.points % 150) / 150) * 100));

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-8 relative overflow-hidden">
        {/* Top Decorative Gradient */}
        <div className="h-28 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 bg-gradient-to-r from-sky-600 via-indigo-600 to-amber-500 relative">
          <div className="absolute top-3 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">
            {currentUser.role === 'librarian' ? 'Akun Pustakawan Resmi' : 'Kartu Anggota Literasi Digital'}
          </div>
        </div>

        {/* Profile Info Row */}
        <div className="relative flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-14 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-white shadow-xl"
              />
              <span className="absolute -bottom-2 -right-2 bg-amber-400 text-slate-950 text-xs font-black p-1.5 rounded-xl shadow-md">
                Lv.{currentLevel}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 justify-center sm:justify-start flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  {currentUser.name}
                </h1>
                {currentUser.role === 'librarian' ? (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Pustakawan
                  </span>
                ) : (
                  <span className="bg-sky-100 text-sky-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                    Bintang Literasi ⭐
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                {currentUser.classOrTitle} • NIS/NIP: {currentUser.nisOrNip}
              </p>
              <p className="text-xs text-slate-600 max-w-lg leading-relaxed pt-1">
                {currentUser.bio}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenUpload}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all shrink-0"
          >
            + Unggah Karya Baru
          </button>
        </div>

        {/* Level XP Progress Bar */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-700 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Kemajuan Level {currentLevel} → Level {currentLevel + 1}</span>
            </span>
            <span className="text-amber-700">
              {currentUser.points} / {nextLevelXp} XP ({currentLevelProgress}%)
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-400 to-amber-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${currentLevelProgress}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Kumpulkan +{nextLevelXp - currentUser.points} XP lagi dengan mengunggah karya atau menyelesaikan tantangan membaca untuk naik level!
          </p>
        </div>

        {/* Key Stats Numbers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 rounded-2xl bg-sky-50 text-sky-900 border border-sky-100">
            <span className="text-[11px] font-bold text-sky-700 block">Buku Dibaca</span>
            <span className="text-2xl font-black">{currentUser.booksReadCount}</span>
            <span className="text-[10px] text-sky-600 block mt-0.5">Koleksi terverifikasi</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50 text-amber-900 border border-amber-100">
            <span className="text-[11px] font-bold text-amber-700 block">Karya Diunggah</span>
            <span className="text-2xl font-black">{userPosts.length}</span>
            <span className="text-[10px] text-amber-600 block mt-0.5">Poster, video & resensi</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50 text-purple-900 border border-purple-100">
            <span className="text-[11px] font-bold text-purple-700 block">Lencana Diperoleh</span>
            <span className="text-2xl font-black">{currentUser.badges.length}</span>
            <span className="text-[10px] text-purple-600 block mt-0.5">Medali penghargaan</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-100">
            <span className="text-[11px] font-bold text-emerald-700 block">Peringkat Sekolah</span>
            <span className="text-2xl font-black">#{currentUser.rank}</span>
            <span className="text-[10px] text-emerald-600 block mt-0.5">Top 3 Pembaca Teraktif</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('works')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'works'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Karya Saya ({userPosts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('borrowed')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'borrowed'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Buku Dipinjam ({currentUser.borrowedBooks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'badges'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Lencana Literasi ({currentUser.badges.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
            activeTab === 'saved'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Koleksi Tersimpan ({savedPosts.length})</span>
        </button>
      </div>

      {/* Tab 1: Karya Saya */}
      {activeTab === 'works' && (
        <div className="space-y-4">
          {userPosts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-base text-slate-800">Kamu belum mengunggah karya</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Setelah membaca buku dari perpustakaan, buatlah poster atau ulasan seru untuk dibagikan ke teman-teman!
              </p>
              <button
                onClick={onOpenUpload}
                className="mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-xs"
              >
                Mulai Unggah Karya Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {userPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="aspect-video bg-slate-900 relative overflow-hidden">
                    <img
                      src={post.mediaUrl || post.bookCover}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full capitalize">
                      {post.workType}
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-sky-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {post.caption}
                    </p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span>Buku: {post.bookTitle}</span>
                      <span className="font-bold text-rose-500">❤️ {post.likesCount}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Buku Dipinjam */}
      {activeTab === 'borrowed' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentUser.borrowedBooks.map((record) => (
              <div
                key={record.id}
                className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 flex items-center gap-4 shadow-xs"
              >
                <img
                  src={record.bookCover}
                  alt={record.bookTitle}
                  className="w-16 h-24 object-cover rounded-xl shadow-xs shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        record.status === 'Dipinjam'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {record.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      Pinjam: {record.borrowDate}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 truncate">
                    {record.bookTitle}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-sky-600" />
                    <span>Jatuh Tempo: <strong>{record.dueDate}</strong></span>
                  </div>

                  {record.status === 'Dipinjam' && onReturnBook && (
                    <button
                      onClick={() => onReturnBook(record.id)}
                      className="mt-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-lg transition-colors"
                    >
                      Kembalikan ke Pustaka
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Lencana Literasi */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentUser.badges.map((badge) => (
            <div
              key={badge.id}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex items-start gap-3.5"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-2xl shrink-0">
                {badge.icon}
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900">
                  {badge.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {badge.description}
                </p>
                {badge.unlockedAt && (
                  <span className="inline-block mt-2 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    Diperoleh: {badge.unlockedAt}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Koleksi Tersimpan */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          {savedPosts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
              <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-base text-slate-800">Belum ada karya yang disimpan</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Kamu bisa menandai karya inspiratif temanmu dengan menekan tombol bookmark pada postingan.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="aspect-video bg-slate-900 relative overflow-hidden">
                    <img
                      src={post.mediaUrl || post.bookCover}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400">
                      Oleh: {post.studentName} ({post.studentClass})
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-sky-600">
                      {post.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
