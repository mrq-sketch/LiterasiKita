import React, { useState } from 'react';
import { X, BookPlus, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Book } from '../types';

interface AddBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBook: (newBook: Omit<Book, 'id' | 'rating' | 'totalReviews'>) => void;
}

export const AddBookModal: React.FC<AddBookModalProps> = ({
  isOpen,
  onClose,
  onAddBook,
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<Book['category']>('Fiksi');
  const [synopsis, setSynopsis] = useState('');
  const [pages, setPages] = useState<number>(240);
  const [shelfLocation, setShelfLocation] = useState('Rak F-06');
  const [totalCopies, setTotalCopies] = useState<number>(3);
  const [publicationYear, setPublicationYear] = useState<number>(2024);
  const [publisher, setPublisher] = useState('Penerbit Nasional');
  const [coverUrl, setCoverUrl] = useState('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80');

  const coverPresets = [
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1532012164546-f432f2e37271?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    onAddBook({
      title: title.trim(),
      author: author.trim(),
      category,
      synopsis: synopsis.trim() || 'Buku koleksi terbaru perpustakaan sekolah.',
      pages: Number(pages) || 200,
      shelfLocation: shelfLocation.trim() || 'Rak Koleksi Baru',
      availableCopies: Number(totalCopies) || 1,
      totalCopies: Number(totalCopies) || 1,
      publicationYear: Number(publicationYear) || 2024,
      publisher: publisher.trim() || 'Penerbit Sekolah',
      coverUrl: coverUrl.trim(),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-800 to-teal-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookPlus className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="font-extrabold text-base text-white">
                Tambah Buku Koleksi Perpustakaan
              </h3>
              <p className="text-xs text-emerald-200">
                Fitur Administrasi Pustakawan Sekolah
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-white/70 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Judul Buku
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Cth: Sang Pemimpi / Sains untuk Kehidupan"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Penulis
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Cth: Andrea Hirata"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800 font-semibold"
              >
                <option value="Fiksi">Fiksi</option>
                <option value="Non-Fiksi">Non-Fiksi</option>
                <option value="Sains & Teknologi">Sains & Teknologi</option>
                <option value="Komik & Grafis">Komik & Grafis</option>
                <option value="Sastra Indonesia">Sastra Indonesia</option>
                <option value="Pengembangan Diri">Pengembangan Diri</option>
                <option value="Sejarah & Budaya">Sejarah & Budaya</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Nomor Rak
              </label>
              <input
                type="text"
                value={shelfLocation}
                onChange={(e) => setShelfLocation(e.target.value)}
                placeholder="Rak F-06"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Jml Eksemplar
              </label>
              <input
                type="number"
                min={1}
                value={totalCopies}
                onChange={(e) => setTotalCopies(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Halaman
              </label>
              <input
                type="number"
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Sinopsis Ringkas
            </label>
            <textarea
              rows={3}
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Gambarkan alur cerita atau tema utama buku ini..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Pilih / Masukkan Sampul Buku
            </label>
            <div className="flex gap-2 mb-2">
              {coverPresets.map((preset, idx) => (
                <img
                  key={idx}
                  src={preset}
                  alt="cover preset"
                  onClick={() => setCoverUrl(preset)}
                  className={`w-12 h-16 object-cover rounded-lg cursor-pointer border-2 ${
                    coverUrl === preset ? 'border-emerald-600 scale-105' : 'border-transparent opacity-60'
                  }`}
                />
              ))}
            </div>
            <input
              type="url"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="URL Gambar Sampul"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-xs text-slate-700"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors"
            >
              Simpan Buku ke Database Perpustakaan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
