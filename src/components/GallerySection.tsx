import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Video, 
  Feather, 
  Mic, 
  Heart, 
  MessageSquare, 
  Star, 
  Award, 
  Play, 
  Filter,
  Eye,
  Bookmark
} from 'lucide-react';
import { StudentPost, WorkType, UserProfile } from '../types';

interface GallerySectionProps {
  posts: StudentPost[];
  currentUser: UserProfile;
  onLikeToggle: (postId: string) => void;
  onBookmarkToggle: (postId: string) => void;
  onOpenUpload: () => void;
  onSelectPost: (post: StudentPost) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  posts,
  currentUser,
  onLikeToggle,
  onBookmarkToggle,
  onOpenUpload,
  onSelectPost,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | WorkType>('all');
  const [librarianPickOnly, setLibrarianPickOnly] = useState(false);

  const filterTabs = [
    { id: 'all', label: 'Semua Karya', icon: Sparkles, count: posts.length },
    { id: 'poster', label: 'Poster & Infografis', icon: ImageIcon, count: posts.filter(p => p.workType === 'poster').length },
    { id: 'video', label: 'Video Reels Literasi', icon: Video, count: posts.filter(p => p.workType === 'video').length },
    { id: 'poem', label: 'Puisi & Resensi Sastra', icon: Feather, count: posts.filter(p => p.workType === 'poem').length },
    { id: 'audio', label: 'Audio & Podcast', icon: Mic, count: posts.filter(p => p.workType === 'audio').length },
  ] as const;

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchType = activeFilter === 'all' || post.workType === activeFilter;
      const matchLibrarian = !librarianPickOnly || post.isLibrarianPick;
      return matchType && matchLibrarian;
    });
  }, [posts, activeFilter, librarianPickOnly]);

  return (
    <div className="space-y-6">
      {/* Gallery Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-2 backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>Etalase Kreativitas & Apresiasi Siswa</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Galeri Karya Literasi Siswa
            </h1>
            <p className="text-sm text-amber-50 mt-1 max-w-xl">
              Lihat ragam bentuk karya yang lahir dari lembaran-lembaran buku: poster desain memukau, reels video ringkas, syair puisi, hingga suara podcast teman-temanmu.
            </p>
          </div>

          <button
            onClick={onOpenUpload}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-xl active:scale-95 transition-all self-start md:self-auto shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Pamerkan Karyamu Di Sini</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Options */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Work Type Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-700'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Librarian Pick Checkbox Filter */}
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 cursor-pointer hover:bg-amber-100 transition-colors shrink-0">
            <input
              type="checkbox"
              checked={librarianPickOnly}
              onChange={(e) => setLibrarianPickOnly(e.target.checked)}
              className="rounded-sm text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
            />
            <Award className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
            <span>Hanya Pilihan Pustakawan</span>
          </label>
        </div>
      </div>

      {/* Grid of Student Works */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-800">Belum ada karya pada kategori ini</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Jadilah siswa pertama yang mengunggah karya untuk kategori ini dan raih +50 XP poin literasi!
          </p>
          <button
            onClick={onOpenUpload}
            className="mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-xs"
          >
            Unggah Karya Sekarang
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            return (
              <div
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Visual Thumbnail Area */}
                <div 
                  className="relative aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer"
                  onClick={() => onSelectPost(post)}
                >
                  <img
                    src={post.mediaUrl || post.bookCover}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                  {/* Top Tags */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20 capitalize flex items-center gap-1">
                      {post.workType === 'poster' && '🎨 Poster'}
                      {post.workType === 'video' && '🎬 Reels'}
                      {post.workType === 'poem' && '✍️ Puisi'}
                      {post.workType === 'audio' && '🎙️ Podcast'}
                    </span>

                    {post.isLibrarianPick && (
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Award className="w-3 h-3 fill-slate-950" />
                        <span>Pilihan Pustakawan</span>
                      </span>
                    )}
                  </div>

                  {/* Center Media Play/Eye Icon indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                      {post.workType === 'video' ? (
                        <Play className="w-6 h-6 fill-slate-900 ml-0.5" />
                      ) : (
                        <Eye className="w-6 h-6" />
                      )}
                    </div>
                  </div>

                  {/* Bottom Caption on Thumbnail */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <img
                        src={post.studentAvatar}
                        alt={post.studentName}
                        className="w-6 h-6 rounded-full object-cover ring-1 ring-white"
                      />
                      <span className="text-xs font-bold truncate">{post.studentName}</span>
                      <span className="text-white/60 text-[10px]">({post.studentClass})</span>
                    </div>
                    <p className="text-xs text-amber-200/90 font-medium truncate">
                      Buku: {post.bookTitle}
                    </p>
                  </div>
                </div>

                {/* Card Content & Interaction */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 
                      className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-amber-600 transition-colors cursor-pointer"
                      onClick={() => onSelectPost(post)}
                    >
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
                      {post.caption}
                    </p>
                  </div>

                  {/* Bottom interaction row */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                      <button
                        onClick={() => onLikeToggle(post.id)}
                        className={`flex items-center gap-1 transition-colors ${
                          post.isLikedByUser ? 'text-rose-600' : 'hover:text-rose-600'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${post.isLikedByUser ? 'fill-rose-600' : ''}`} />
                        <span>{post.likesCount}</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                        <span>{post.comments.length}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectPost(post)}
                      className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
                    >
                      <span>Lihat Lengkap</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
