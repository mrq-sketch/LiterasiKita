import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  MapPin,
  Barcode
} from 'lucide-react';
import { Book, UserProfile } from '../types';

interface BorrowModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
  currentUser: UserProfile;
  onConfirmBorrow: (book: Book, durationDays: number) => void;
}

export const BorrowModal: React.FC<BorrowModalProps> = ({
  isOpen,
  onClose,
  book,
  currentUser,
  onConfirmBorrow,
}) => {
  if (!isOpen || !book) return null;

  const [durationDays, setDurationDays] = useState<number>(14);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [success, setSuccess] = useState(false);

  // Calculate return date
  const today = new Date();
  const returnDate = new Date();
  returnDate.setDate(today.getDate() + durationDays);

  const formattedReturnDate = returnDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleBorrow = () => {
    if (!agreedTerms) return;
    setSuccess(true);
    setTimeout(() => {
      onConfirmBorrow(book, durationDays);
      setSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-base text-white">
              Formulir Peminjaman Koleksi Pustaka
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Selected Book Summary Card */}
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-sky-50/70 border border-sky-100">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-14 h-20 object-cover rounded-xl shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-bold text-sky-800 bg-sky-200/60 px-2 py-0.5 rounded-full">
                {book.category}
              </span>
              <h4 className="font-extrabold text-slate-900 text-sm truncate mt-1">
                {book.title}
              </h4>
              <p className="text-xs text-slate-600 truncate">
                oleh {book.author}
              </p>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                <span className="flex items-center gap-0.5">
                  <MapPin className="w-3 h-3 text-sky-600" />
                  {book.shelfLocation}
                </span>
                <span>•</span>
                <span className="text-emerald-700 font-semibold">
                  Tersedia {book.availableCopies} Eks
                </span>
              </div>
            </div>
          </div>

          {/* Member Badge & Barcode info */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Peminjam:</span>
              <span className="font-bold text-slate-800">
                {currentUser.name} ({currentUser.classOrTitle})
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Nomor Induk Siswa (NIS):</span>
              <span className="font-mono font-bold text-slate-800">
                {currentUser.nisOrNip}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-slate-200/80">
              <span className="text-slate-500 font-medium">Kode Barcode Buku:</span>
              <span className="font-mono font-bold text-slate-700 flex items-center gap-1">
                <Barcode className="w-4 h-4 text-slate-500" />
                LENTERA-{book.id.toUpperCase()}-2026
              </span>
            </div>
          </div>

          {/* Duration Options */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Pilih Durasi Peminjaman:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDurationDays(7)}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  durationDays === 7
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>7 Hari (1 Minggu)</span>
                <span className="text-[10px] opacity-80">Cocok untuk komik / buku tipis</span>
              </button>

              <button
                type="button"
                onClick={() => setDurationDays(14)}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  durationDays === 14
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>14 Hari (2 Minggu)</span>
                <span className="text-[10px] opacity-80">Rekomendasi untuk novel tebal</span>
              </button>
            </div>
          </div>

          {/* Return Date Alert */}
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
            <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                Batas Waktu Pengembalian: {formattedReturnDate}
              </p>
              <p className="text-[11px] text-amber-800/80 mt-0.5">
                Silakan bawa buku fisik ini ke meja pustakawan Ibu Ratna untuk cap barcode resmi.
              </p>
            </div>
          </div>

          {/* Checkbox agreement */}
          <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="mt-0.5 rounded-sm text-sky-600 focus:ring-sky-500"
            />
            <span>
              Saya berjanji menjaga kondisi buku tetap bersih, tidak melipat halaman, dan bersiap membuat resensi karya setelah membaca.
            </span>
          </label>

          {/* Confirm Button */}
          <button
            onClick={handleBorrow}
            disabled={!agreedTerms || book.availableCopies <= 0}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-700 hover:from-sky-500 hover:to-indigo-600 disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Konfirmasi Peminjaman Buku</span>
          </button>
        </div>

        {/* Success Splash */}
        {success && (
          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center text-white p-6 z-20 animate-in zoom-in-95">
            <div className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-2xl mb-3 shadow-lg shadow-emerald-500/30 animate-bounce">
              ✓
            </div>
            <h4 className="text-lg font-black text-white">
              Peminjaman Berhasil Dicatat!
            </h4>
            <p className="text-xs text-slate-300 mt-1 text-center">
              Buku telah dimasukkan ke daftar pinjaman di profilmu. Selamat membaca!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
