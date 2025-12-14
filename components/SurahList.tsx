import React, { useState } from 'react';
import { SurahData } from '../types';
import { Bookmark, Star } from 'lucide-react';

interface SurahListProps {
  surahs: SurahData[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  searchTerm: string;
  bookmarks: number[];
}

const SurahList: React.FC<SurahListProps> = ({ surahs, selectedId, onSelect, searchTerm, bookmarks }) => {
  const [filter, setFilter] = useState<'all' | 'makki' | 'madani' | 'bookmarked'>('all');

  const filtered = surahs.filter(s => {
    const matchesSearch = s.name.includes(searchTerm) || s.quranOrder.toString().includes(searchTerm);
    if (!matchesSearch) return false;

    if (filter === 'makki') return s.revelationType === 'Makki';
    if (filter === 'madani') return s.revelationType === 'Madani';
    if (filter === 'bookmarked') return bookmarks.includes(s.id);
    return true;
  });

  const FilterTab = ({ id, label }: { id: typeof filter, label: string }) => (
    <button
      onClick={() => setFilter(id)}
      className={`
        flex-1 text-xs py-1.5 rounded-md font-amiri transition-colors
        ${filter === id ? 'bg-deep-emerald text-white shadow-sm font-bold' : 'text-gray-500 hover:bg-gray-100'}
      `}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col h-full bg-white/80 border-l border-islamic-gold/10">
      
      {/* Filter Tabs */}
      <div className="p-3 border-b border-gray-100 bg-white">
        <div className="flex bg-gray-50 p-1 rounded-lg gap-1">
           <FilterTab id="all" label="تمام" />
           <FilterTab id="makki" label="مکی" />
           <FilterTab id="madani" label="مدنی" />
           <button onClick={() => setFilter('bookmarked')} className={`px-2 rounded-md ${filter === 'bookmarked' ? 'text-islamic-gold' : 'text-gray-400'}`}>
             <Bookmark className={`w-4 h-4 ${filter === 'bookmarked' ? 'fill-islamic-gold' : ''}`} />
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-thin">
        <div className="px-2 py-1 text-xs text-gray-400 font-nastaliq text-right">
            {filtered.length} سورتیں
        </div>
        
        {filtered.map((surah) => {
          const isBookmarked = bookmarks.includes(surah.id);
          return (
            <div 
                key={surah.id}
                onClick={() => onSelect(surah.id)}
                className={`
                p-3 rounded-xl cursor-pointer transition-all duration-200 border
                flex items-center gap-3 relative overflow-hidden group
                ${selectedId === surah.id 
                    ? 'bg-deep-emerald text-white border-deep-emerald shadow-lg ring-1 ring-deep-emerald/50' 
                    : 'bg-white border-gray-50 hover:border-islamic-gold/30 hover:bg-cream hover:shadow-md'
                }
                `}
            >
                <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 font-arabic shrink-0
                ${selectedId === surah.id 
                    ? 'bg-white/10 text-white border-white/20' 
                    : 'bg-cream text-deep-emerald border-islamic-gold/20'}
                `}>
                {surah.quranOrder}
                </div>
                
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                        <h4 className={`font-nastaliq text-lg leading-relaxed truncate ${selectedId === surah.id ? 'text-white' : 'text-gray-800'}`}>
                            {surah.name}
                        </h4>
                        {isBookmarked && (
                            <Star className={`w-3 h-3 ${selectedId === surah.id ? 'text-islamic-gold fill-islamic-gold' : 'text-islamic-gold fill-islamic-gold'}`} />
                        )}
                    </div>
                    <div className={`text-xs flex gap-2 font-amiri mt-0.5 ${selectedId === surah.id ? 'text-white/70' : 'text-gray-500'}`}>
                        <span>{surah.revelationType === 'Makki' ? 'مکی' : 'مدنی'}</span>
                        <span className="opacity-50">•</span>
                        <span>{surah.versesCount} آیات</span>
                    </div>
                </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center p-8 text-gray-400">
             <p className="font-nastaliq text-lg">کوئی سورت نہیں ملی</p>
             <button onClick={() => setFilter('all')} className="mt-2 text-sm text-islamic-gold font-amiri hover:underline">فلٹر صاف کریں</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurahList;