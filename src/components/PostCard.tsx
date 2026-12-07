import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  Star, 
  Award, 
  BookOpen, 
  Play, 
  Pause, 
  Volume2, 
  Check, 
  Send, 
  Quote, 
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { StudentPost, UserProfile, Comment } from '../types';

interface PostCardProps {
  post: StudentPost;
  currentUser: UserProfile;
  onLikeToggle: (postId: string) => void;
  onBookmarkToggle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onToggleLibrarianPick?: (postId: string) => void;
  onSelectBook?: (bookId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUser,
  onLikeToggle,
  onBookmarkToggle,
  onAddComment,
  onToggleLibrarianPick,
  onSelectBook,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(post.id, commentInput.trim());
    setCommentInput('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const getWorkTypeBadge = () => {
    switch (post.workType) {
      case 'poster':
        return { label: 'Poster & Infografis', color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '🎨' };
      case 'video':
        return { label: 'Video Reels Literasi', color: 'bg-rose-50 text-rose-700 border-rose-200', icon: '🎬' };
      case 'poem':
        return { label: 'Puisi & Resensi Sastra', color: 'bg-purple-50 text-purple-700 border-purple-200', icon: '✍️' };
      case 'audio':
        return { label: 'Audio & Podcast Ringkas', color: 'bg-amber-50 text-amber-800 border-amber-200', icon: '🎙️' };
      default:
        return { label: 'Ulasan Buku', color: 'bg-sky-50 text-sky-700 border-sky-200', icon: '📖' };
    }
  };

  const badgeInfo = getWorkTypeBadge();

  return (
    <article className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow overflow-hidden mb-6">
      {/* Top Header: Student info & Linked Book info */}
      <div className="p-4 sm:p-5 pb-3">
        <div className="flex items-start justify-between gap-3">
          {/* Author avatar & info */}
          <div className="flex items-center gap-3">
            <img
              src={post.studentAvatar}
              alt={post.studentName}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-sky-500/30"
            />
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                  {post.studentName}
                </h3>
                <span className="text-slate-400 text-xs">•</span>
                <span className="text-xs text-slate-500 font-medium">
                  {post.studentClass}
                </span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  {post.studentBadge}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {post.createdAt}
              </p>
            </div>
          </div>

          {/* Librarian Pick Badge & Toggle */}
          <div className="flex items-center gap-2">
            {post.isLibrarianPick && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-extrabold text-[11px] shadow-xs">
                <Award className="w-3.5 h-3.5 fill-slate-950" />
                <span className="hidden sm:inline">Pilihan Pustakawan</span>
                <span className="sm:hidden">Pilihan</span>
              </div>
            )}

            {currentUser.role === 'librarian' && onToggleLibrarianPick && (
              <button
                onClick={() => onToggleLibrarianPick(post.id)}
                className={`p-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all ${
                  post.isLibrarianPick
                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-amber-50 hover:text-amber-700'
                }`}
                title="Beri status karya pilihan perpustakaan"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="hidden md:inline">{post.isLibrarianPick ? 'Hapus Pilihan' : 'Pilih Karya'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Linked Book Pill Bar */}
        <div 
          onClick={() => onSelectBook && onSelectBook(post.bookId)}
          className="mt-3.5 flex items-center justify-between p-2 sm:p-2.5 rounded-2xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200/80 cursor-pointer transition-colors group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={post.bookCover}
              alt={post.bookTitle}
              className="w-7 h-10 object-cover rounded-md shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wide">
                  Membahas Buku
                </span>
                <span className="text-slate-300">•</span>
                <div className="flex items-center text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < post.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-sky-600 truncate transition-colors">
                {post.bookTitle}
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                oleh {post.bookAuthor}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 pl-2">
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${badgeInfo.color}`}>
              {badgeInfo.icon} {badgeInfo.label}
            </span>
          </div>
        </div>
      </div>

      {/* Main Work Title & Caption */}
      <div className="px-4 sm:px-5 pb-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
          {post.title}
        </h2>
        <p className="text-sm text-slate-600 mt-2 whitespace-pre-line leading-relaxed">
          {post.caption}
        </p>

        {/* Favorite Quote Golden Box */}
        {post.favoriteQuote && (
          <div className="mt-3.5 p-3.5 sm:p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 relative">
            <Quote className="w-5 h-5 text-amber-500/40 absolute top-2.5 left-2.5 -scale-x-100" />
            <div className="pl-5">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block mb-0.5">
                Kutipan Emas Favorit:
              </span>
              <p className="text-xs sm:text-sm italic font-serif text-slate-800 leading-relaxed font-medium">
                {post.favoriteQuote}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Media Container */}
      {post.mediaUrl && (
        <div className="relative bg-slate-950 overflow-hidden">
          {post.workType === 'poster' && (
            <div 
              className="relative cursor-pointer group flex items-center justify-center bg-slate-900 max-h-[500px]"
              onClick={() => setImageModalOpen(true)}
            >
              <img
                src={post.mediaUrl}
                alt={post.title}
                className="w-full object-cover max-h-[500px] group-hover:scale-[1.01] transition-transform duration-300"
              />
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Ketuk untuk perbesar karya</span>
              </div>
            </div>
          )}

          {post.workType === 'video' && (
            <div className="relative aspect-video max-h-[460px] bg-slate-900 flex items-center justify-center overflow-hidden">
              <img
                src={post.mediaUrl}
                alt="Video thumbnail"
                className={`w-full h-full object-cover ${isPlayingVideo ? 'scale-105 filter contrast-105' : 'brightness-90'} transition-all duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Play / Pause Overlay Button */}
              <button
                onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                className="absolute z-10 w-16 h-16 rounded-full bg-rose-600/90 hover:bg-rose-500 text-white flex items-center justify-center shadow-xl shadow-rose-600/40 hover:scale-110 active:scale-95 transition-all"
              >
                {isPlayingVideo ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 fill-white" />}
              </button>

              {/* Video Player HUD */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="font-bold">Reels Ulasan Literasi</span>
                  <span className="text-white/60">({post.videoDuration || '01:05'})</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 bg-black/40 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-semibold">Suara Aktif</span>
                </div>
              </div>
            </div>
          )}

          {post.workType === 'audio' && (
            <div className="p-5 sm:p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                    🎙️
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-300">Podcast Ulasan Buku Sekolah</p>
                    <p className="text-[11px] text-slate-400">Durasi: {post.audioDuration || '03:48'}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/10">
                  Audio Stereo
                </span>
              </div>

              {/* Sound Waveform Simulation */}
              <div className="flex items-center gap-1.5 h-12 my-2 px-2 bg-white/5 rounded-2xl border border-white/10">
                {Array.from({ length: 32 }).map((_, idx) => {
                  const heights = [30, 45, 70, 90, 60, 40, 85, 95, 60, 35, 75, 55, 80, 100, 65, 45, 85, 60, 40, 90, 75, 50, 65, 80, 55, 40, 70, 85, 45, 60, 30, 50];
                  const h = heights[idx % heights.length];
                  return (
                    <div
                      key={idx}
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        isPlayingAudio
                          ? 'bg-gradient-to-t from-amber-400 to-amber-200 animate-pulse'
                          : 'bg-slate-700'
                      }`}
                      style={{
                        height: isPlayingAudio ? `${Math.max(15, (h * (idx % 2 === 0 ? 1 : 0.8)))}%` : '20%',
                      }}
                    />
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Jeda Podcast</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-slate-950" />
                      <span>Putar Rekaman Suara</span>
                    </>
                  )}
                </button>
                <span className="text-xs text-slate-400 font-mono">
                  {isPlayingAudio ? '01:14' : '00:00'} / {post.audioDuration || '03:48'}
                </span>
              </div>
            </div>
          )}

          {post.workType === 'poem' && (
            <div className="relative p-6 sm:p-8 bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 text-white">
              <div className="max-w-md mx-auto text-center space-y-3">
                <Quote className="w-8 h-8 text-purple-400/40 mx-auto" />
                <h4 className="font-serif italic text-lg sm:text-xl text-purple-200">
                  {post.title}
                </h4>
                <p className="font-serif italic text-sm text-purple-100/90 leading-relaxed">
                  "Menembus batas dinding kelas, menatap impian di langit luas. Lewat buku kukayuh perahu akal, menuju pelabuhan masa depan yang kekal."
                </p>
                <p className="text-[11px] font-sans text-purple-300 pt-2 tracking-wider uppercase font-semibold">
                  ~ Karya {post.studentName} ({post.studentClass}) ~
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="px-4 sm:px-5 pt-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-lg hover:bg-sky-100 cursor-pointer transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action Bar (Like, Comment, Share, Bookmark) */}
      <div className="p-4 sm:p-5 pt-3 border-t border-slate-100 mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Like Button */}
          <button
            onClick={() => onLikeToggle(post.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-90 ${
              post.isLikedByUser
                ? 'text-rose-600 bg-rose-50 hover:bg-rose-100'
                : 'text-slate-600 hover:text-rose-600 hover:bg-slate-100'
            }`}
          >
            <Heart
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${
                post.isLikedByUser ? 'fill-rose-600 text-rose-600 scale-110' : ''
              }`}
            />
            <span>{post.likesCount}</span>
            <span className="hidden sm:inline font-medium">Suka</span>
          </button>

          {/* Comment Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-600 hover:text-sky-600 hover:bg-slate-100 font-bold text-xs sm:text-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>{post.comments.length}</span>
            <span className="hidden sm:inline font-medium">Komentar</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-600 hover:text-amber-600 hover:bg-slate-100 font-bold text-xs sm:text-sm transition-colors"
            title="Bagikan Tautan Karya"
          >
            {copiedShare ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 text-xs">Tersalin!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline font-medium">Bagikan</span>
              </>
            )}
          </button>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={() => onBookmarkToggle(post.id)}
          className={`p-2 rounded-xl transition-colors ${
            post.isBookmarkedByUser
              ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
          }`}
          title="Simpan ke Koleksi Saya"
        >
          <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${post.isBookmarkedByUser ? 'fill-amber-500' : ''}`} />
        </button>
      </div>

      {/* Interactive Comments Drawer / Section */}
      {showComments && (
        <div className="bg-slate-50/80 p-4 sm:p-5 border-t border-slate-200/80 animate-in fade-in duration-200">
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
            {post.comments.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-3 italic">
                Belum ada komentar. Jadilah yang pertama memberikan apresiasi karya temanmu! ✨
              </p>
            ) : (
              post.comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2.5">
                  <img
                    src={comment.authorAvatar}
                    alt={comment.authorName}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                  />
                  <div className="flex-1 bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200 text-xs shadow-xs">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-800">
                          {comment.authorName}
                        </span>
                        {comment.isLibrarian && (
                          <span className="bg-emerald-100 text-emerald-800 font-extrabold text-[9px] px-1.5 py-0.5 rounded-full">
                            Pustakawan
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400">
                          {comment.authorClass}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {comment.createdAt}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 pt-1">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover hidden sm:block ring-1 ring-sky-400"
            />
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder={`Beri komentar apresiasi sebagai ${currentUser.name.split(' ')[0]}...`}
              className="flex-1 bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!commentInput.trim()}
              className="p-2 sm:px-4 sm:py-2 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center gap-1 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
        </div>
      )}

      {/* Image Modal for Poster */}
      {imageModalOpen && post.mediaUrl && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in"
          onClick={() => setImageModalOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl">
            <img
              src={post.mediaUrl}
              alt={post.title}
              className="max-h-[85vh] w-auto object-contain mx-auto rounded-xl shadow-2xl"
            />
            <button
              onClick={() => setImageModalOpen(false)}
              className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white p-2 rounded-full text-xs"
            >
              ✕ Tutup
            </button>
          </div>
        </div>
      )}
    </article>
  );
};
