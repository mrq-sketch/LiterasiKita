import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  Star, 
  Award, 
  Send, 
  Quote, 
  Play, 
  Pause, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { StudentPost, UserProfile } from '../types';

interface PostDetailModalProps {
  post: StudentPost | null;
  onClose: () => void;
  currentUser: UserProfile;
  onLikeToggle: (postId: string) => void;
  onBookmarkToggle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onSelectBook?: (bookId: string) => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  onClose,
  currentUser,
  onLikeToggle,
  onBookmarkToggle,
  onAddComment,
  onSelectBook,
}) => {
  if (!post) return null;

  const [commentInput, setCommentInput] = useState('');
  const [isPlayingMedia, setIsPlayingMedia] = useState(false);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(post.id, commentInput.trim());
    setCommentInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 sm:p-5 animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col md:flex-row">
        {/* Close Button Mobile/Desktop */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Media Showcase (50%) */}
        <div className="md:w-1/2 bg-slate-950 flex items-center justify-center relative min-h-[280px] md:min-h-full">
          {post.workType === 'poster' && post.mediaUrl && (
            <img
              src={post.mediaUrl}
              alt={post.title}
              className="w-full h-full object-contain max-h-[500px] md:max-h-[85vh]"
            />
          )}

          {post.workType === 'video' && post.mediaUrl && (
            <div className="relative w-full h-full min-h-[300px] flex items-center justify-center">
              <img
                src={post.mediaUrl}
                alt="Video"
                className="w-full h-full object-cover brightness-75"
              />
              <button
                onClick={() => setIsPlayingMedia(!isPlayingMedia)}
                className="absolute w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
              >
                {isPlayingMedia ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 fill-white" />}
              </button>
            </div>
          )}

          {post.workType === 'poem' && (
            <div className="p-8 text-center text-white">
              <Quote className="w-12 h-12 text-purple-400 mx-auto mb-3 opacity-60" />
              <p className="font-serif italic text-lg text-purple-100 max-w-xs mx-auto leading-relaxed">
                "{post.caption}"
              </p>
            </div>
          )}

          {post.workType === 'audio' && (
            <div className="p-8 text-center text-white">
              <div className="w-20 h-20 rounded-3xl bg-amber-500 text-slate-950 flex items-center justify-center text-3xl mx-auto mb-4 shadow-xl">
                🎙️
              </div>
              <h4 className="font-bold text-amber-300">Podcast Ulasan Buku</h4>
              <p className="text-xs text-slate-400 mt-1">Durasi: {post.audioDuration || '03:48'}</p>
              <button
                onClick={() => setIsPlayingMedia(!isPlayingMedia)}
                className="mt-4 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
              >
                {isPlayingMedia ? 'Jeda Suara' : 'Dengarkan Rekaman'}
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Details & Real-Time Comments (50%) */}
        <div className="md:w-1/2 flex flex-col justify-between max-h-[60vh] md:max-h-[85vh] bg-white">
          {/* Header Info */}
          <div className="p-5 border-b border-slate-100 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={post.studentAvatar}
                alt={post.studentName}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-sky-500/20"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 text-sm truncate">
                    {post.studentName}
                  </h4>
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.2 rounded-full">
                    {post.studentBadge}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {post.studentClass} • {post.createdAt}
                </p>
              </div>
            </div>

            {/* Linked Book */}
            <div 
              onClick={() => onSelectBook && onSelectBook(post.bookId)}
              className="p-2.5 rounded-2xl bg-sky-50/80 border border-sky-100 flex items-center gap-2.5 cursor-pointer hover:bg-sky-100/70 transition-colors"
            >
              <img
                src={post.bookCover}
                alt={post.bookTitle}
                className="w-8 h-11 object-cover rounded-md shadow-xs shrink-0"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-sky-700 uppercase">Membahas Buku:</span>
                <p className="text-xs font-bold text-slate-900 truncate">{post.bookTitle}</p>
                <div className="flex items-center text-amber-500">
                  {Array.from({ length: post.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>

            <h3 className="font-extrabold text-slate-900 text-base leading-snug">
              {post.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-h-32 overflow-y-auto">
              {post.caption}
            </p>

            {post.favoriteQuote && (
              <div className="p-3 rounded-xl bg-amber-50 text-xs italic text-amber-900 border border-amber-200">
                <span className="font-bold uppercase text-[10px] not-italic block text-amber-800">
                  Kutipan Emas:
                </span>
                "{post.favoriteQuote}"
              </div>
            )}
          </div>

          {/* Comments List */}
          <div className="p-5 flex-1 overflow-y-auto space-y-3 bg-slate-50/50">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Komentar Apresiasi ({post.comments.length})
            </h5>
            {post.comments.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-4">
                Belum ada komentar. Berikan apresiasi pertamamu!
              </p>
            ) : (
              post.comments.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5 text-xs">
                  <img
                    src={c.authorAvatar}
                    alt={c.authorName}
                    className="w-7 h-7 rounded-full object-cover shrink-0"
                  />
                  <div className="bg-white p-2.5 rounded-2xl border border-slate-200 flex-1 shadow-2xs">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold text-slate-800">{c.authorName}</span>
                      <span className="text-[10px] text-slate-400">{c.createdAt}</span>
                    </div>
                    <p className="text-slate-600">{c.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Action Footer & Comment Form */}
          <div className="p-4 border-t border-slate-100 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <button
                onClick={() => onLikeToggle(post.id)}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ${
                  post.isLikedByUser ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Heart className={`w-4 h-4 ${post.isLikedByUser ? 'fill-rose-600' : ''}`} />
                <span>{post.likesCount} Suka</span>
              </button>

              <button
                onClick={() => onBookmarkToggle(post.id)}
                className={`p-2 rounded-xl text-xs ${
                  post.isBookmarkedByUser ? 'text-amber-600 bg-amber-50' : 'text-slate-400 hover:bg-slate-100'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${post.isBookmarkedByUser ? 'fill-amber-500' : ''}`} />
              </button>
            </div>

            <form onSubmit={handleCommentSubmit} className="flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Tulis komentar apresiasi..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="px-4 py-2 bg-sky-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
