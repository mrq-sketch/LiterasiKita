import React from 'react';
import { 
  Trophy, 
  Flame, 
  BookMarked, 
  Calendar, 
  Sparkles, 
  ArrowRight, 
  Star,
  CheckCircle2
} from 'lucide-react';
import { Book, UserProfile } from '../types';

interface FeedSidebarProps {
  popularBooks: Book[];
  leaderboardUsers: UserProfile[];
  onSelectBook: (bookId: string) => void;
  onOpenChallenges: () => void;
  onBorrowBook: (book: Book) => void;
}

export const FeedSidebar: React.FC<FeedSidebarProps> = ({
  popularBooks,
  leaderboardUsers,
  onSelectBook,
  onOpenChallenges,
  onBorrowBook,
}) => {
  return (
    <div className="space-y-6">
      {/* Leaderboard Siswa Literat Bulan Ini */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Trophy className="w-4 h-4 fill-amber-500" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">
                Siswa Literat Bulan Ini
              </h3>
              <p className="text-[11px] text-slate-400">Peringkat Poin Literasi (XP)</p>
            </div>
          </div>
          <button
            onClick={onOpenChallenges}
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-0.5"
          >
            Semua <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {leaderboardUsers.slice(0, 5).map((user, index) => {
            const rankStyles = [
              'bg-amber-400 text-slate-950 ring-2 ring-amber-300', // 1st
              'bg-slate-300 text-slate-900 ring-2 ring-slate-200', // 2nd
              'bg-amber-700 text-white ring-2 ring-amber-600', // 3rd
            ];
            const badgeRank = index < 3 ? rankStyles[index] : 'bg-slate-100 text-slate-600';

            return (
              <div
                key={user.id}
                className="flex items-center justify-between p-2 rounded-2xl hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${badgeRank}`}
                  >
                    {index + 1}
                  </div>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0 ring-1 ring-slate-200"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate group-hover:text-sky-600">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {user.classOrTitle} • {user.booksReadCount} Buku
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
                    {user.points} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Buku Populer Minggu Ini */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
              <Flame className="w-4 h-4 fill-rose-500" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">
                Buku Populer Minggu Ini
              </h3>
              <p className="text-[11px] text-slate-400">Paling banyak diulas siswa</p>
            </div>
          </div>
        </div>

        <div className="space-y-3.5">
          {popularBooks.slice(0, 4).map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between gap-3 p-2 rounded-2xl hover:bg-sky-50/60 transition-colors group border border-transparent hover:border-sky-100"
            >
              <div 
                className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                onClick={() => onSelectBook(book.id)}
              >
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-10 h-14 object-cover rounded-lg shadow-xs shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate group-hover:text-sky-600">
                    {book.title}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {book.author}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="flex items-center text-[10px] text-amber-600 font-bold">
                      <Star className="w-2.5 h-2.5 fill-amber-400 mr-0.5" />
                      {book.rating}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className={`text-[10px] font-semibold ${book.availableCopies > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {book.availableCopies > 0 ? `${book.availableCopies} Tersedia` : 'Sedang Dipinjam'}
                    </span>
                  </div>
                </div>
              </div>

              {book.availableCopies > 0 ? (
                <button
                  onClick={() => onBorrowBook(book)}
                  className="shrink-0 px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white font-bold text-[11px] transition-colors"
                >
                  Pinjam
                </button>
              ) : (
                <span className="shrink-0 text-[10px] font-medium text-slate-400 px-2 py-1 bg-slate-100 rounded-lg">
                  Penuh
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Agenda & Pengumuman Perpustakaan */}
      <div className="bg-gradient-to-br from-indigo-900 to-sky-950 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-xl" />
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Agenda Literasi Pekan Ini
          </span>
        </div>

        <h4 className="font-bold text-sm text-white mb-1.5">
          Pojok Baca & Bedah Buku Fiksi Fantasi
        </h4>
        <p className="text-xs text-indigo-200 leading-relaxed mb-4">
          Jumat, 13.30 WIB di Ruang Baca Terbuka. Dapatkan poin ekstra +50 XP dan sertifikat apresiasi!
        </p>

        <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium">Batas Pengembalian Buku:</span>
          <span className="font-bold text-amber-300">14 Hari</span>
        </div>
      </div>
    </div>
  );
};
