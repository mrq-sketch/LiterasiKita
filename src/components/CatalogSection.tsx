import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Star, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Plus, 
  MapPin, 
  Layers,
  ArrowUpDown,
  BookMarked,
  Info
} from 'lucide-react';
import { Book, UserProfile } from '../types';

interface CatalogSectionProps {
  books: Book[];
  currentUser: UserProfile;
  onBorrowBook: (book: Book) => void;
  onUploadForBook: (book: Book) => void;
  onOpenAddBookModal?: () => void;
  selectedBookId?: string | null;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  books,
  currentUser,
  onBorrowBook,
  onUploadForBook,
  onOpenAddBookModal,
  selectedBookId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'title'>('popular');
  const [detailModalBook, setDetailModalBook] = useState<Book | null>(null);

  const categories = [
    'Semua',
    'Fiksi',
    'Non-Fiksi',
    'Sains & Teknologi',
    'Komik & Grafis',
    'Sastra Indonesia',
    'Pengembangan Diri',
  ];

  const filteredBooks = useMemo(() => {
    return books
      .filter((b) => {
        const matchesSearch =
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.publisher.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.shelfLocation.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === 'Semua' || b.category === selectedCategory;

        const matchesAvailability = !onlyAvailable || b.availableCopies > 0;

        return matchesSearch && matchesCategory && matchesAvailability;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return b.totalReviews - a.totalReviews; // default popular
      });
  }, [books, searchQuery, selectedCategory, onlyAvailable, sortBy]);

  return (
    <div className="space-y-6">
      {/* Top Banner / Header */}
      <div className="bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-sky-800/40">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold mb-2">
              <BookMarked className="w-3.5 h-3.5" />
              <span>Sistem Katalog Buku Perpustakaan (OPAC Digital)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Katalog Koleksi Pustaka Lentera Ilmu
            </h1>
            <p className="text-sm text-sky-200 mt-1 max-w-xl">
              Cari buku fisik di perpustakaan sekolah, cek nomor panggil rak, ajukan pinjaman instan, dan unggah karya kreasimu setelah membaca!
            </p>
          </div>

          {currentUser.role === 'librarian' && onOpenAddBookModal && (
            <button
              onClick={onOpenAddBookModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all self-start md:self-auto shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>+ Tambah Buku Koleksi Baru</span>
            </button>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan judul buku, penulis, penerbit, nomor rak..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Bersihkan
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Only Available Toggle */}
            <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded-sm text-sky-600 focus:ring-sky-500 w-3.5 h-3.5"
              />
              <span>Hanya yang Tersedia</span>
            </label>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent focus:outline-hidden text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <option value="popular">Paling Populer</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="title">Judul (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Categories Pill Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Book Count Bar */}
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Menampilkan <span className="text-slate-900 font-extrabold">{filteredBooks.length}</span> Judul Buku
        </p>
        <span className="text-xs text-slate-400 font-medium">
          Dapat dipinjam langsung secara fisik di perpustakaan
        </span>
      </div>

      {/* Book Cards Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-800">Tidak ada buku yang cocok</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Coba ganti kata kunci pencarian atau ubah filter kategori untuk menemukan buku lain.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Semua');
              setOnlyAvailable(false);
            }}
            className="mt-4 px-4 py-2 bg-sky-50 text-sky-700 rounded-xl font-bold text-xs hover:bg-sky-100 transition-colors"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredBooks.map((book) => {
            const isAvailable = book.availableCopies > 0;

            return (
              <div
                key={book.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Book Cover Area */}
                <div 
                  className="relative aspect-[4/5] bg-slate-100 overflow-hidden cursor-pointer"
                  onClick={() => setDetailModalBook(book)}
                >
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />

                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                    {book.category}
                  </span>

                  {/* Availability Badge */}
                  <div className="absolute top-3 right-3">
                    {isAvailable ? (
                      <span className="bg-emerald-500/90 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-xs">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Tersedia ({book.availableCopies})</span>
                      </span>
                    ) : (
                      <span className="bg-rose-500/90 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 backdrop-blur-xs">
                        <Clock className="w-3 h-3" />
                        <span>Dipinjam</span>
                      </span>
                    )}
                  </div>

                  {/* Rating & Location Tag on Cover Bottom */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-1 font-bold bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-xs text-amber-300">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{book.rating}</span>
                      <span className="text-white/60 text-[10px]">({book.totalReviews} resensi)</span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-200 bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-xs">
                      <MapPin className="w-3 h-3 text-sky-300" />
                      <span className="truncate max-w-[90px]">{book.shelfLocation.split(' ')[1] || book.shelfLocation}</span>
                    </div>
                  </div>
                </div>

                {/* Book Details Info */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 
                      className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-1 group-hover:text-sky-600 transition-colors cursor-pointer"
                      onClick={() => setDetailModalBook(book)}
                    >
                      {book.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      oleh {book.author}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                      {book.synopsis}
                    </p>
                  </div>

                  {/* Shelf Location details */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-sky-600" />
                      {book.shelfLocation}
                    </span>
                    <span>{book.pages} Hal • {book.publicationYear}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-1">
                    {/* Borrow Button */}
                    <button
                      onClick={() => onBorrowBook(book)}
                      disabled={!isAvailable}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${
                        isAvailable
                          ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-xs active:scale-95'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{isAvailable ? 'Pinjam Buku Ini' : 'Stok Sedang Dipinjam'}</span>
                    </button>

                    {/* Write Review / Upload Work for this book */}
                    <button
                      onClick={() => onUploadForBook(book)}
                      className="w-full py-2 px-3 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100/80 text-amber-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Unggah Karya untuk Buku Ini</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Book Detail Modal */}
      {detailModalBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setDetailModalBook(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 text-sm font-bold"
            >
              ✕ Tutup
            </button>

            <div className="flex flex-col sm:flex-row gap-6">
              <img
                src={detailModalBook.coverUrl}
                alt={detailModalBook.title}
                className="w-36 h-52 sm:w-44 sm:h-64 object-cover rounded-2xl shadow-lg shrink-0 mx-auto sm:mx-0"
              />
              <div className="flex-1 space-y-3">
                <span className="bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {detailModalBook.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  {detailModalBook.title}
                </h2>
                <p className="text-sm font-bold text-slate-700">
                  Penulis: <span className="font-normal text-slate-600">{detailModalBook.author}</span>
                </p>
                <p className="text-sm font-bold text-slate-700">
                  Penerbit: <span className="font-normal text-slate-600">{detailModalBook.publisher} ({detailModalBook.publicationYear})</span>
                </p>

                <div className="flex items-center gap-4 text-xs py-2 border-y border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px]">LOKASI RAK</span>
                    <span className="font-bold text-slate-800">{detailModalBook.shelfLocation}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">JUMLAH HALAMAN</span>
                    <span className="font-bold text-slate-800">{detailModalBook.pages} Halaman</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">KETERSEDIAAN</span>
                    <span className={`font-bold ${detailModalBook.availableCopies > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {detailModalBook.availableCopies} dari {detailModalBook.totalCopies} Eks
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Sinopsis Buku:
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {detailModalBook.synopsis}
                  </p>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    onClick={() => {
                      const b = detailModalBook;
                      setDetailModalBook(null);
                      onBorrowBook(b);
                    }}
                    disabled={detailModalBook.availableCopies <= 0}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm"
                  >
                    Pinjam Buku Sekarang
                  </button>
                  <button
                    onClick={() => {
                      const b = detailModalBook;
                      setDetailModalBook(null);
                      onUploadForBook(b);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm"
                  >
                    Unggah Karya Buku Ini
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
