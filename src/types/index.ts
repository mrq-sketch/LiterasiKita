export type WorkType = 'poster' | 'video' | 'poem' | 'audio' | 'review';

export interface Comment {
  id: string;
  authorName: string;
  authorClass: string;
  authorAvatar: string;
  isLibrarian?: boolean;
  content: string;
  createdAt: string;
  likes: number;
}

export interface StudentPost {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  studentAvatar: string;
  studentBadge: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  bookCover: string;
  workType: WorkType;
  title: string;
  caption: string;
  favoriteQuote?: string;
  mediaUrl?: string; // image or poster URL
  mediaAspect?: string; // 'aspect-video' | 'aspect-[3/4]' | etc.
  audioDuration?: string;
  videoDuration?: string;
  rating: number; // 1-5
  tags: string[];
  likesCount: number;
  isLikedByUser?: boolean;
  comments: Comment[];
  sharesCount: number;
  bookmarksCount: number;
  isBookmarkedByUser?: boolean;
  isLibrarianPick?: boolean;
  createdAt: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Fiksi' | 'Non-Fiksi' | 'Sains & Teknologi' | 'Komik & Grafis' | 'Sastra Indonesia' | 'Pengembangan Diri' | 'Sejarah & Budaya';
  coverUrl: string;
  synopsis: string;
  pages: number;
  shelfLocation: string; // e.g., "Rak F-04"
  availableCopies: number;
  totalCopies: number;
  rating: number;
  totalReviews: number;
  publicationYear: number;
  publisher: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
  level: number;
}

export interface BorrowedRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  bookCover: string;
  borrowDate: string;
  dueDate: string;
  status: 'Dipinjam' | 'Selesai' | 'Terlambat';
}

export interface UserProfile {
  id: string;
  name: string;
  role: 'student' | 'librarian';
  nisOrNip: string;
  classOrTitle: string; // e.g. "Kelas 8B" or "Pustakawan Madya"
  avatar: string;
  bio: string;
  points: number;
  booksReadCount: number;
  worksUploadedCount: number;
  rank: number;
  badges: Badge[];
  borrowedBooks: BorrowedRecord[];
}

export interface ReadingChallenge {
  id: string;
  title: string;
  description: string;
  category: string;
  targetCount: number;
  currentCount: number;
  rewardPoints: number;
  badgeReward: string;
  deadline: string;
  joined: boolean;
  icon: string;
  color: string;
}
