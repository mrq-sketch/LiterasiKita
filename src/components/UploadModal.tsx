import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  BookOpen, 
  Image as ImageIcon, 
  Video, 
  Feather, 
  Mic, 
  Star, 
  Quote, 
  CheckCircle2, 
  Upload,
  AlertCircle
} from 'lucide-react';
import { Book, WorkType, StudentPost, UserProfile } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  books: Book[];
  currentUser: UserProfile;
  initialSelectedBook?: Book | null;
  onSubmitWork: (newPost: Omit<StudentPost, 'id' | 'createdAt' | 'likesCount' | 'sharesCount' | 'bookmarksCount' | 'comments'>) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  books,
  currentUser,
  initialSelectedBook,
  onSubmitWork,
}) => {
  if (!isOpen) return null;

  const [selectedBookId, setSelectedBookId] = useState<string>(
    initialSelectedBook ? initialSelectedBook.id : books[0]?.id || ''
  );
  const [workType, setWorkType] = useState<WorkType>('poster');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [favoriteQuote, setFavoriteQuote] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [tagsInput, setTagsInput] = useState('#LiterasiSekolah, #ResensiKreatif');
  const [customMediaUrl, setCustomMediaUrl] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Preset media options for quick attractive samples
  const presetMediaOptions: Record<WorkType, string[]> = {
    poster: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80',
    ],
    video: [
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    ],
    poem: [
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    ],
    audio: [
      'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    ],
    review: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    ],
  };

  const [selectedPresetMedia, setSelectedPresetMedia] = useState<string>(
    presetMediaOptions.poster[0]
  );

  const currentBook = books.find((b) => b.id === selectedBookId) || books[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !caption.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const finalMediaUrl = customMediaUrl.trim() || selectedPresetMedia;

    onSubmitWork({
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentClass: currentUser.classOrTitle.split('•')[0].trim(),
      studentAvatar: currentUser.avatar,
      studentBadge: currentUser.role === 'librarian' ? 'Pustakawan' : 'Bintang Literasi ⭐',
      bookId: currentBook?.id || 'book-custom',
      bookTitle: currentBook?.title || 'Buku Pilihan Pribadi',
      bookAuthor: currentBook?.author || 'Penulis Favorit',
      bookCover: currentBook?.coverUrl || selectedPresetMedia,
      workType,
      title: title.trim(),
      caption: caption.trim(),
      favoriteQuote: favoriteQuote.trim() || undefined,
      mediaUrl: finalMediaUrl,
      mediaAspect: workType === 'poster' ? 'aspect-[4/3]' : 'aspect-video',
      videoDuration: workType === 'video' ? '01:00' : undefined,
      audioDuration: workType === 'audio' ? '03:15' : undefined,
      rating,
      tags,
    });

    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      onClose();
    }, 1200);
  };

  const workTypeButtons = [
    { type: 'poster', label: 'Poster / Infografis', icon: ImageIcon },
    { type: 'video', label: 'Video Reels / Ulasan', icon: Video },
    { type: 'poem', label: 'Puisi / Cerpen', icon: Feather },
    { type: 'audio', label: 'Audio / Podcast', icon: Mic },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                Unggah Karya Literasi Siswa
              </h3>
              <p className="text-xs text-amber-300 font-medium">
                Dapatkan +50 XP Poin Literasi untuk setiap karya yang diunggah!
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Step 1: Pilih Buku */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <span>1. Pilih Buku Koleksi Perpustakaan</span>
            </label>
            <select
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} — {b.author} ({b.category})
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Pilih Jenis Karya */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              2. Pilih Jenis Karya Kreatif
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {workTypeButtons.map((btn) => {
                const Icon = btn.icon;
                const isSelected = workType === btn.type;
                return (
                  <button
                    key={btn.type}
                    type="button"
                    onClick={() => {
                      setWorkType(btn.type);
                      setSelectedPresetMedia(presetMediaOptions[btn.type][0]);
                    }}
                    className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs scale-102'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{btn.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Judul & Rating */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                3. Judul Karyamu
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Cth: Resensi Visual Klan Bulan / Reels 60 Detik..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Rating Buku (1-5)
              </label>
              <div className="flex items-center gap-1 py-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-hidden"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4: Caption / Ulasan & Kutipan Emas */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                4. Ulasan Singkat / Kesan Membaca
              </label>
              <textarea
                required
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Ceritakan apa yang paling kamu sukai dari buku ini dan pesan moralnya..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5 text-amber-600" />
                <span>Kutipan Emas / Kalimat Favorit dari Buku (Opsional)</span>
              </label>
              <input
                type="text"
                value={favoriteQuote}
                onChange={(e) => setFavoriteQuote(e.target.value)}
                placeholder='Cth: "Man Jadda Wajada — Siapa yang bersungguh-sungguh..."'
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs sm:text-sm italic text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Step 5: Media / Gambar / Banner Karya */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              5. Pilih Ilustrasi / Poster Karya
            </label>
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {presetMediaOptions[workType]?.map((url, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setSelectedPresetMedia(url);
                    setCustomMediaUrl('');
                  }}
                  className={`w-20 h-16 rounded-xl overflow-hidden cursor-pointer border-2 shrink-0 relative transition-transform ${
                    selectedPresetMedia === url && !customMediaUrl
                      ? 'border-amber-500 scale-105 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="preset" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="pt-1">
              <input
                type="url"
                value={customMediaUrl}
                onChange={(e) => setCustomMediaUrl(e.target.value)}
                placeholder="Atau tempel URL gambar / video kreasimu di sini (opsional)..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-xs text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Tagar / Kata Kunci (Pisahkan dengan koma)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-xs text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Publikasikan Karya ke Feed & Dapatkan +50 XP!</span>
            </button>
          </div>
        </form>

        {/* Success Alert Overlay */}
        {showSuccessToast && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center text-white p-6 z-20 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-3xl mb-3 shadow-lg shadow-emerald-500/40 animate-bounce">
              🎉
            </div>
            <h4 className="text-xl font-black text-amber-300">
              Karya Berhasil Diunggah!
            </h4>
            <p className="text-sm text-slate-200 mt-1 text-center">
              Selamat! Kamu baru saja mendapatkan <strong>+50 Poin Literasi (XP)</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
