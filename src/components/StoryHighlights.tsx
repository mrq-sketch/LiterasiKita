import React, { useState } from 'react';
import { sampleStoryHighlights } from '../data/mockData';
import { Sparkles, X, Heart, MessageSquare, BookOpen, Quote } from 'lucide-react';

export const StoryHighlights: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<typeof sampleStoryHighlights[0] | null>(null);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Sorotan Inspirasi & Mading Digital Hari Ini</span>
        </h2>
        <span className="text-xs text-slate-400 font-medium hidden sm:inline">
          Ketuk lingkaran untuk melihat sorotan
        </span>
      </div>

      {/* Story Bar Horizontal Scrolling */}
      <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-2 pt-1 scrollbar-none scroll-smooth">
        {sampleStoryHighlights.map((story) => (
          <button
            key={story.id}
            onClick={() => setSelectedStory(story)}
            className="flex flex-col items-center gap-2 group shrink-0 focus:outline-hidden"
          >
            <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-sky-500 group-hover:scale-105 transition-transform duration-200 shadow-md">
              <div className="p-0.5 bg-white rounded-full">
                <img
                  src={story.avatar}
                  alt={story.title}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover group-hover:brightness-95 transition-all"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
                ★
              </span>
            </div>
            <div className="text-center w-20">
              <p className="text-xs font-bold text-slate-800 truncate group-hover:text-sky-600 transition-colors">
                {story.title}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {story.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Story Preview Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 text-white p-6 shadow-2xl border border-slate-700 overflow-hidden">
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <img
                src={selectedStory.avatar}
                alt={selectedStory.title}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400"
              />
              <div>
                <h4 className="font-bold text-white text-base">{selectedStory.title}</h4>
                <p className="text-xs text-amber-300 font-medium">{selectedStory.subtitle}</p>
              </div>
            </div>

            <div className="my-6 p-6 rounded-2xl bg-white/10 border border-white/10 relative">
              <Quote className="w-8 h-8 text-amber-400/40 absolute top-3 left-3 -scale-x-100" />
              <p className="relative z-10 text-base sm:text-lg font-serif italic text-amber-100 leading-relaxed text-center pt-2">
                {selectedStory.quote}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
              <div className="flex items-center gap-1.5 text-sky-300 font-semibold">
                <BookOpen className="w-4 h-4" />
                <span>Pustaka Lentera Ilmu</span>
              </div>
              <button
                onClick={() => setSelectedStory(null)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
