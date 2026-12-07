import React, { useState } from 'react';
import { 
  Navbar 
} from './components/Navbar';
import { 
  HeroBanner 
} from './components/HeroBanner';
import { 
  StoryHighlights 
} from './components/StoryHighlights';
import { 
  PostCard 
} from './components/PostCard';
import { 
  FeedSidebar 
} from './components/FeedSidebar';
import { 
  CatalogSection 
} from './components/CatalogSection';
import { 
  GallerySection 
} from './components/GallerySection';
import { 
  ChallengesSection 
} from './components/ChallengesSection';
import { 
  ProfileSection 
} from './components/ProfileSection';
import { 
  UploadModal 
} from './components/UploadModal';
import { 
  BorrowModal 
} from './components/BorrowModal';
import { 
  AddBookModal 
} from './components/AddBookModal';
import { 
  PostDetailModal 
} from './components/PostDetailModal';
import { 
  ShareAppModal 
} from './components/ShareAppModal';
import { 
  NotificationToast, 
  ToastMessage 
} from './components/NotificationToast';

import { 
  initialBooks, 
  initialPosts, 
  currentStudentUser, 
  librarianUser, 
  initialChallenges, 
  leaderboardUsers as initialLeaderboard 
} from './data/mockData';
import { 
  Book, 
  StudentPost, 
  UserProfile, 
  ReadingChallenge, 
  Comment 
} from './types';
import { 
  Sparkles, 
  Flame, 
  Award, 
  BookOpen, 
  Compass, 
  Heart, 
  Share2, 
  HelpCircle,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  // Navigation & User State
  const [activeTab, setActiveTab] = useState<'feed' | 'catalog' | 'gallery' | 'challenges' | 'profile'>('feed');
  const [currentUser, setCurrentUser] = useState<UserProfile>(currentStudentUser);

  // App Data State
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [posts, setPosts] = useState<StudentPost[]>(initialPosts);
  const [challenges, setChallenges] = useState<ReadingChallenge[]>(initialChallenges);
  const [leaderboardUsers, setLeaderboardUsers] = useState<UserProfile[]>(initialLeaderboard);

  // Feed Filter State
  const [feedFilter, setFeedFilter] = useState<'all' | 'popular' | 'librarian' | 'poster' | 'video' | 'audio'>('all');

  // Modals State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadSelectedBook, setUploadSelectedBook] = useState<Book | null>(null);

  const [isBorrowOpen, setIsBorrowOpen] = useState(false);
  const [borrowTargetBook, setBorrowTargetBook] = useState<Book | null>(null);

  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [activeDetailPost, setActiveDetailPost] = useState<StudentPost | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message: string, type: 'success' | 'xp' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Switch between Student and Librarian
  const toggleUserRole = () => {
    if (currentUser.role === 'student') {
      setCurrentUser(librarianUser);
      addToast(
        'Beralih ke Akun Pustakawan',
        'Halo Ibu Ratna! Anda sekarang dapat memilih karya siswa dan mengelola katalog perpustakaan.',
        'info'
      );
    } else {
      setCurrentUser(currentStudentUser);
      addToast(
        'Beralih ke Akun Siswa',
        'Halo Alya Rahmawati! Selamat menikmati petualangan literasi.',
        'info'
      );
    }
  };

  // Like Toggle
  const handleLikeToggle = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLikedByUser;
          return {
            ...post,
            isLikedByUser: isLiked,
            likesCount: isLiked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1),
          };
        }
        return post;
      })
    );
  };

  // Bookmark Toggle
  const handleBookmarkToggle = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isBookmarked = !post.isBookmarkedByUser;
          if (isBookmarked) {
            addToast('Disimpan ke Profil', 'Karya telah ditambahkan ke koleksi favoritmu.', 'success');
          }
          return {
            ...post,
            isBookmarkedByUser: isBookmarked,
            bookmarksCount: isBookmarked ? post.bookmarksCount + 1 : Math.max(0, post.bookmarksCount - 1),
          };
        }
        return post;
      })
    );
  };

  // Add Comment
  const handleAddComment = (postId: string, content: string) => {
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      authorName: currentUser.name,
      authorClass: currentUser.role === 'librarian' ? 'Pustakawan' : currentUser.classOrTitle.split('•')[0].trim(),
      authorAvatar: currentUser.avatar,
      isLibrarian: currentUser.role === 'librarian',
      content,
      createdAt: 'Baru saja',
      likes: 0,
    };

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );

    addToast('Komentar Terkirim!', 'Terima kasih telah memberikan apresiasi literasi!', 'success');
  };

  // Librarian Pick Toggle
  const handleToggleLibrarianPick = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newState = !post.isLibrarianPick;
          addToast(
            newState ? 'Karya Ditandai Pilihan Pustakawan!' : 'Tanda Pilihan Dihapus',
            newState
              ? `Karya "${post.title}" mendapat lencana verifikasi perpustakaan!`
              : 'Status telah diperbarui.',
            'info'
          );
          return {
            ...post,
            isLibrarianPick: newState,
          };
        }
        return post;
      })
    );
  };

  // Upload New Work
  const handleUploadWork = (
    newWorkData: Omit<StudentPost, 'id' | 'createdAt' | 'likesCount' | 'sharesCount' | 'bookmarksCount' | 'comments'>
  ) => {
    const newPost: StudentPost = {
      ...newWorkData,
      id: `post-${Date.now()}`,
      createdAt: 'Baru saja',
      likesCount: 1,
      isLikedByUser: true,
      sharesCount: 0,
      bookmarksCount: 0,
      comments: [],
    };

    // Add to posts
    setPosts([newPost, ...posts]);

    // Give points to user (+50 XP)
    setCurrentUser((prev) => ({
      ...prev,
      points: prev.points + 50,
      worksUploadedCount: prev.worksUploadedCount + 1,
    }));

    // Update leaderboard
    setLeaderboardUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              points: u.points + 50,
              worksUploadedCount: u.worksUploadedCount + 1,
            }
          : u
      ).sort((a, b) => b.points - a.points)
    );

    addToast(
      '+50 XP Poin Literasi!',
      `Hebat! Karyamu "${newPost.title}" sekarang tayang di feed utama sekolah!`,
      'xp'
    );
  };

  // Borrow Book Handler
  const handleConfirmBorrow = (book: Book, durationDays: number) => {
    // Decrement available copies
    setBooks((prevBooks) =>
      prevBooks.map((b) =>
        b.id === book.id
          ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) }
          : b
      )
    );

    const todayStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + durationDays);
    const dueDateStr = dueDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

    // Add to user borrowed list
    setCurrentUser((prev) => ({
      ...prev,
      borrowedBooks: [
        {
          id: `br-${Date.now()}`,
          bookId: book.id,
          bookTitle: book.title,
          bookCover: book.coverUrl,
          borrowDate: todayStr,
          dueDate: dueDateStr,
          status: 'Dipinjam',
        },
        ...prev.borrowedBooks,
      ],
      points: prev.points + 10, // bonus 10 XP for reading a book
    }));

    addToast(
      'Buku Berhasil Dipinjam! (+10 XP)',
      `Batas pengembalian untuk "${book.title}" adalah ${dueDateStr}. Selamat membaca!`,
      'success'
    );
  };

  // Return Book Handler
  const handleReturnBook = (recordId: string) => {
    setCurrentUser((prev) => ({
      ...prev,
      borrowedBooks: prev.borrowedBooks.map((b) =>
        b.id === recordId ? { ...b, status: 'Selesai' } : b
      ),
      booksReadCount: prev.booksReadCount + 1,
    }));

    addToast(
      'Buku Telah Dikembalikan!',
      'Terima kasih telah membaca dan mengembalikan buku tepat waktu.',
      'success'
    );
  };

  // Add Book (Librarian)
  const handleAddBook = (newBookData: Omit<Book, 'id' | 'rating' | 'totalReviews'>) => {
    const newBook: Book = {
      ...newBookData,
      id: `book-${Date.now()}`,
      rating: 5.0,
      totalReviews: 0,
    };
    setBooks([newBook, ...books]);
    addToast(
      'Buku Baru Ditambahkan!',
      `"${newBook.title}" kini telah terdaftar di rak perpustakaan dan siap dipinjam.`,
      'success'
    );
  };

  // Join Challenge
  const handleJoinChallenge = (challengeId: string) => {
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId ? { ...c, joined: true } : c
      )
    );
    addToast(
      'Tantangan Dimulai!',
      'Misi membaca telah diaktifkan di profilmu. Raih XP dan lencana!',
      'xp'
    );
  };

  // Action helpers
  const handleOpenUploadForBook = (book: Book) => {
    setUploadSelectedBook(book);
    setIsUploadOpen(true);
  };

  const handleOpenBorrow = (book: Book) => {
    setBorrowTargetBook(book);
    setIsBorrowOpen(true);
  };

  // Filtered feed posts
  const filteredFeedPosts = posts.filter((post) => {
    if (feedFilter === 'popular') return post.likesCount > 30;
    if (feedFilter === 'librarian') return post.isLibrarianPick;
    if (feedFilter === 'poster') return post.workType === 'poster';
    if (feedFilter === 'video') return post.workType === 'video';
    if (feedFilter === 'audio') return post.workType === 'audio';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-16 md:pb-0">
      {/* 1. Header & Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        toggleUserRole={toggleUserRole}
        onOpenUpload={() => {
          setUploadSelectedBook(null);
          setIsUploadOpen(true);
        }}
        onOpenShare={() => setIsShareOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        {/* TAB 1: BERANDA / FEED SOSIAL MEDIA */}
        {activeTab === 'feed' && (
          <div>
            {/* Hero Banner with Stats */}
            <HeroBanner
              onOpenUpload={() => {
                setUploadSelectedBook(null);
                setIsUploadOpen(true);
              }}
              onExploreCatalog={() => setActiveTab('catalog')}
              onSearchSubmit={(query) => {
                setActiveTab('catalog');
              }}
            />

            {/* Story / Highlights Bar */}
            <StoryHighlights />

            {/* Main Feed Grid: 2 Columns on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Timeline Feed Posts (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                {/* Timeline Filters */}
                <div className="bg-white rounded-2xl border border-slate-200 p-2.5 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none shadow-xs">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs font-bold text-slate-400 pl-2 pr-1 uppercase tracking-wider hidden sm:inline">
                      Filter Feed:
                    </span>
                    <button
                      onClick={() => setFeedFilter('all')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        feedFilter === 'all'
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      🌟 Terbaru
                    </button>
                    <button
                      onClick={() => setFeedFilter('popular')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        feedFilter === 'popular'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      🔥 Populer
                    </button>
                    <button
                      onClick={() => setFeedFilter('librarian')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        feedFilter === 'librarian'
                          ? 'bg-amber-500 text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      ⭐ Pilihan Pustakawan
                    </button>
                    <button
                      onClick={() => setFeedFilter('video')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        feedFilter === 'video'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      🎬 Reels
                    </button>
                    <button
                      onClick={() => setFeedFilter('poster')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        feedFilter === 'poster'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      🎨 Poster
                    </button>
                  </div>

                  <span className="text-[11px] font-semibold text-slate-400 pr-2 shrink-0 hidden md:inline">
                    {filteredFeedPosts.length} Kiriman
                  </span>
                </div>

                {/* Post Cards List */}
                {filteredFeedPosts.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                    <Sparkles className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="font-bold text-slate-700">Tidak ada postingan dalam filter ini</p>
                    <button
                      onClick={() => setFeedFilter('all')}
                      className="mt-3 px-3 py-1.5 bg-sky-50 text-sky-700 text-xs font-bold rounded-lg"
                    >
                      Tampilkan Semua
                    </button>
                  </div>
                ) : (
                  filteredFeedPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUser={currentUser}
                      onLikeToggle={handleLikeToggle}
                      onBookmarkToggle={handleBookmarkToggle}
                      onAddComment={handleAddComment}
                      onToggleLibrarianPick={handleToggleLibrarianPick}
                      onSelectBook={(bookId) => {
                        setActiveTab('catalog');
                      }}
                    />
                  ))
                )}
              </div>

              {/* Right Column: Widgets / Sidebar (4 cols) */}
              <div className="lg:col-span-4 sticky top-24">
                <FeedSidebar
                  popularBooks={books}
                  leaderboardUsers={leaderboardUsers}
                  onSelectBook={(bookId) => {
                    setActiveTab('catalog');
                  }}
                  onOpenChallenges={() => setActiveTab('challenges')}
                  onBorrowBook={handleOpenBorrow}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KATALOG BUKU PERPUSTAKAAN */}
        {activeTab === 'catalog' && (
          <CatalogSection
            books={books}
            currentUser={currentUser}
            onBorrowBook={handleOpenBorrow}
            onUploadForBook={handleOpenUploadForBook}
            onOpenAddBookModal={() => setIsAddBookOpen(true)}
          />
        )}

        {/* TAB 3: GALERI KARYA SISWA */}
        {activeTab === 'gallery' && (
          <GallerySection
            posts={posts}
            currentUser={currentUser}
            onLikeToggle={handleLikeToggle}
            onBookmarkToggle={handleBookmarkToggle}
            onOpenUpload={() => {
              setUploadSelectedBook(null);
              setIsUploadOpen(true);
            }}
            onSelectPost={(post) => setActiveDetailPost(post)}
          />
        )}

        {/* TAB 4: TANTANGAN BACA & LEADERBOARD */}
        {activeTab === 'challenges' && (
          <ChallengesSection
            challenges={challenges}
            leaderboardUsers={leaderboardUsers}
            currentUser={currentUser}
            onJoinChallenge={handleJoinChallenge}
            onOpenUpload={() => {
              setUploadSelectedBook(null);
              setIsUploadOpen(true);
            }}
          />
        )}

        {/* TAB 5: PROFIL SAYA */}
        {activeTab === 'profile' && (
          <ProfileSection
            currentUser={currentUser}
            userPosts={posts.filter((p) => p.studentId === currentUser.id)}
            savedPosts={posts.filter((p) => p.isBookmarkedByUser)}
            onOpenUpload={() => {
              setUploadSelectedBook(null);
              setIsUploadOpen(true);
            }}
            onSelectPost={(post) => setActiveDetailPost(post)}
            onReturnBook={handleReturnBook}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 mt-16 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800 text-xs leading-relaxed">
            <div className="space-y-3 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-base text-white">
                  Literasi<span className="text-amber-400">Kita</span>
                </span>
              </div>
              <p className="text-slate-400">
                Platform sosial media literasi sekolah interaktif wadah siswa membaca, mengekspresikan karya kreatif, dan saling mengapresiasi inspirasi buku.
              </p>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                Layanan Perpustakaan
              </h5>
              <ul className="space-y-1.5 text-slate-400">
                <li>• Jam Layanan: Senin - Jumat (07.30 - 15.30 WIB)</li>
                <li>• Sirkulasi Peminjaman Mandiri & Digital</li>
                <li>• Pojok Diskusi & Bedah Buku Mingguan</li>
                <li>• Ruang Multimedia Audio Visual</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                Pedoman Karya Siswa
              </h5>
              <ul className="space-y-1.5 text-slate-400">
                <li>• Menjunjung orisinalitas & etika apresiasi</li>
                <li>• Bebas SARA dan bahasa ramah santun</li>
                <li>• Sertakan selalu kutipan inspiratif buku</li>
                <li>• Raih lencana resmi verifikasi Pustakawan</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h5 className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                Kepala Perpustakaan
              </h5>
              <p className="text-slate-400">
                Dra. Ratna Kusuma, S.I.Pust<br />
                Perpustakaan Lentera Ilmu SMP Harapan Bangsa<br />
                Jl. Pendidikan No. 45, Indonesia
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-xs gap-3">
            <p>© 2026 LiterasiKita — Gerakan Literasi Sekolah Masa Kini. Hak Cipta Dilindungi.</p>
            <div className="flex items-center gap-4">
              <span>Ramah Remaja & Edukatif</span>
              <span>•</span>
              <span>Kreatif, Cerdas, Berkarakter ✨</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        books={books}
        currentUser={currentUser}
        initialSelectedBook={uploadSelectedBook}
        onSubmitWork={handleUploadWork}
      />

      <BorrowModal
        isOpen={isBorrowOpen}
        onClose={() => setIsBorrowOpen(false)}
        book={borrowTargetBook}
        currentUser={currentUser}
        onConfirmBorrow={handleConfirmBorrow}
      />

      <AddBookModal
        isOpen={isAddBookOpen}
        onClose={() => setIsAddBookOpen(false)}
        onAddBook={handleAddBook}
      />

      <PostDetailModal
        post={activeDetailPost}
        onClose={() => setActiveDetailPost(null)}
        currentUser={currentUser}
        onLikeToggle={handleLikeToggle}
        onBookmarkToggle={handleBookmarkToggle}
        onAddComment={handleAddComment}
        onSelectBook={(bookId) => {
          setActiveDetailPost(null);
          setActiveTab('catalog');
        }}
      />

      <ShareAppModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        appUrl={
          typeof window !== 'undefined' && window.location.href
            ? window.location.href.split('?')[0]
            : 'https://ais-pre-vzcvsgz75qiembncosmhqt-209569425556.asia-southeast1.run.app'
        }
      />

      {/* Floating Notifications */}
      <NotificationToast
        toasts={toasts}
        onDismiss={removeToast}
      />
    </div>
  );
}
