import React, { useState } from 'react';
import { 
  Trophy, 
  Target, 
  Calendar, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Flame, 
  Star, 
  Medal,
  Award
} from 'lucide-react';
import { ReadingChallenge, UserProfile } from '../types';

interface ChallengesSectionProps {
  challenges: ReadingChallenge[];
  leaderboardUsers: UserProfile[];
  currentUser: UserProfile;
  onJoinChallenge: (challengeId: string) => void;
  onOpenUpload: () => void;
}

export const ChallengesSection: React.FC<ChallengesSectionProps> = ({
  challenges,
  leaderboardUsers,
  currentUser,
  onJoinChallenge,
  onOpenUpload,
}) => {
  const [activeTab, setActiveTab] = useState<'challenges' | 'leaderboard'>('challenges');

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-purple-800/40">
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>Gamifikasi Literasi & Papan Prestasi Sekolah</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tantangan Membaca & Papan Juara
            </h1>
            <p className="text-sm text-purple-200 mt-1 max-w-xl">
              Ikuti misi membaca buku bertema khusus, raih poin XP, buka lencana bergengsi, dan jadilah Bintang Literasi Sekolah bulan ini!
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl backdrop-blur-xs self-start md:self-auto">
            <button
              onClick={() => setActiveTab('challenges')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'challenges'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-white hover:text-amber-200'
              }`}
            >
              Misi & Tantangan
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'leaderboard'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-white hover:text-amber-200'
              }`}
            >
              Papan Peringkat (XP)
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'challenges' ? (
        /* Challenges Grid */
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" />
              <span>Tantangan Aktif Bulan Ini</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">
              Selesaikan misi untuk menaikkan level profilmu
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((challenge) => {
              const progressPercentage = Math.min(
                100,
                Math.round((challenge.currentCount / challenge.targetCount) * 100)
              );
              const isCompleted = challenge.currentCount >= challenge.targetCount;

              return (
                <div
                  key={challenge.id}
                  className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl p-2 rounded-2xl bg-slate-100 flex items-center justify-center">
                          {challenge.icon}
                        </span>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                            {challenge.category}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            <span>Batas: {challenge.deadline}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
                          +{challenge.rewardPoints} XP
                        </span>
                      </div>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base mb-1.5">
                      {challenge.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {challenge.description}
                    </p>

                    {/* Reward Badge Preview */}
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs mb-4">
                      <span className="text-slate-500 font-medium">Hadiah Lencana:</span>
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        {challenge.badgeReward}
                      </span>
                    </div>

                    {/* Progress Bar (if joined) */}
                    {challenge.joined && (
                      <div className="space-y-1.5 mb-4">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-600">Progres Misi</span>
                          <span className="text-indigo-600">
                            {challenge.currentCount} / {challenge.targetCount} ({progressPercentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isCompleted
                                ? 'bg-emerald-500'
                                : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                            }`}
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    {challenge.joined ? (
                      isCompleted ? (
                        <div className="w-full py-2.5 rounded-xl bg-emerald-50 text-emerald-800 font-bold text-xs text-center flex items-center justify-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Tantangan Berhasil Dituntaskan! 🎉</span>
                        </div>
                      ) : (
                        <button
                          onClick={onOpenUpload}
                          className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Unggah Karya untuk Misi Ini</span>
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => onJoinChallenge(challenge.id)}
                        className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Target className="w-3.5 h-3.5 text-amber-400" />
                        <span>Ikuti Tantangan Ini</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Leaderboard Full Table */
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Papan Peringkat Literasi Sekolah</span>
              </h2>
              <p className="text-xs text-slate-500">
                Diperbarui setiap hari berdasarkan jumlah membaca buku, karya kreatif, dan apresiasi pustakawan.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-900 self-start sm:self-auto">
              Posisi Kamu: Peringkat #{currentUser.rank} ({currentUser.points} XP)
            </div>
          </div>

          {/* Podium Top 3 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 max-w-xl mx-auto items-end text-center mb-6">
            {/* Rank 2 */}
            {leaderboardUsers[1] && (
              <div className="flex flex-col items-center">
                <div className="relative mb-2">
                  <img
                    src={leaderboardUsers[1].avatar}
                    alt={leaderboardUsers[1].name}
                    className="w-14 h-14 sm:w-18 sm:h-18 rounded-full object-cover ring-4 ring-slate-300"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-300 text-slate-900 text-xs font-black px-2 py-0.5 rounded-full">
                    #2
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate w-full">
                  {leaderboardUsers[1].name.split(' ')[0]}
                </h4>
                <span className="text-[10px] text-slate-400">{leaderboardUsers[1].classOrTitle}</span>
                <span className="text-xs font-black text-slate-700 mt-1">{leaderboardUsers[1].points} XP</span>
                <div className="h-16 w-full bg-slate-100 rounded-t-2xl mt-2 flex items-center justify-center font-black text-slate-400">
                  🥈
                </div>
              </div>
            )}

            {/* Rank 1 */}
            {leaderboardUsers[0] && (
              <div className="flex flex-col items-center">
                <div className="relative mb-2">
                  <span className="text-xl absolute -top-4 left-1/2 -translate-x-1/2">👑</span>
                  <img
                    src={leaderboardUsers[0].avatar}
                    alt={leaderboardUsers[0].name}
                    className="w-18 h-18 sm:w-22 sm:h-22 rounded-full object-cover ring-4 ring-amber-400 shadow-lg"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full">
                    #1
                  </span>
                </div>
                <h4 className="text-xs sm:text-base font-extrabold text-slate-900 truncate w-full">
                  {leaderboardUsers[0].name.split(' ')[0]}
                </h4>
                <span className="text-[10px] text-slate-500 font-semibold">{leaderboardUsers[0].classOrTitle}</span>
                <span className="text-sm font-black text-amber-600 mt-1">{leaderboardUsers[0].points} XP</span>
                <div className="h-24 w-full bg-amber-100 rounded-t-2xl mt-2 flex items-center justify-center font-black text-amber-600">
                  🥇
                </div>
              </div>
            )}

            {/* Rank 3 */}
            {leaderboardUsers[2] && (
              <div className="flex flex-col items-center">
                <div className="relative mb-2">
                  <img
                    src={leaderboardUsers[2].avatar}
                    alt={leaderboardUsers[2].name}
                    className="w-14 h-14 sm:w-18 sm:h-18 rounded-full object-cover ring-4 ring-amber-700/60"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-xs font-black px-2 py-0.5 rounded-full">
                    #3
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate w-full">
                  {leaderboardUsers[2].name.split(' ')[0]}
                </h4>
                <span className="text-[10px] text-slate-400">{leaderboardUsers[2].classOrTitle}</span>
                <span className="text-xs font-black text-slate-700 mt-1">{leaderboardUsers[2].points} XP</span>
                <div className="h-12 w-full bg-amber-50 rounded-t-2xl mt-2 flex items-center justify-center font-black text-amber-700">
                  🥉
                </div>
              </div>
            )}
          </div>

          {/* Table List of All Participants */}
          <div className="divide-y divide-slate-100">
            {leaderboardUsers.map((user, idx) => (
              <div
                key={user.id}
                className={`flex items-center justify-between p-3.5 rounded-2xl transition-colors ${
                  user.id === currentUser.id ? 'bg-sky-50/80 border border-sky-200' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 font-black text-xs text-slate-400 text-center">
                    #{idx + 1}
                  </span>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-sm text-slate-800 truncate">
                        {user.name}
                      </p>
                      {user.id === currentUser.id && (
                        <span className="bg-sky-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full">
                          SAYA
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">
                      {user.classOrTitle} • {user.booksReadCount} Buku • {user.worksUploadedCount} Karya
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-black text-sm text-amber-700 block">
                    {user.points} XP
                  </span>
                  <span className="text-[10px] text-slate-400">Level {Math.floor(user.points / 150) + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
