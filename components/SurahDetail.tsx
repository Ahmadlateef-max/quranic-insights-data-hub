import React, { useState } from 'react';
import { SurahData, AppSettings } from '../types';
import Button from './Button';
import { BookOpen, Info, AlignRight, List, Scroll, Edit2, Save, X, Printer, Share2, Bookmark, Check } from 'lucide-react';

interface SurahDetailProps {
  surah: SurahData;
  onUpdate: (updatedSurah: SurahData) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  settings: AppSettings;
}

const SurahDetail: React.FC<SurahDetailProps> = ({ surah, onUpdate, isBookmarked, onToggleBookmark, settings }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'vocabulary' | 'verses'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<SurahData>(surah);
  const [showToast, setShowToast] = useState(false);

  // Sync state if prop changes
  React.useEffect(() => {
    setFormData(surah);
    setIsEditing(false);
  }, [surah.id]);

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleShare = () => {
    const text = `*${surah.name}*\n\nمرکزی موضوع: ${surah.centralTheme}\n\nوجہ تسمیہ: ${surah.namingReason}\n\n(قرآنی انسائٹس ایپ سے بھیجا گیا)`;
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Font Scaling Calculations
  const baseScale = settings.fontSize;
  const pSize = `${1.1 * baseScale}rem`;
  const arabicSize = `${2.2 * baseScale}rem`;

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`
        flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-t-xl transition-all font-nastaliq font-bold text-sm md:text-lg border-b-0
        ${activeTab === id 
          ? 'bg-white text-deep-emerald shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] border-t-4 border-islamic-gold' 
          : 'bg-transparent text-gray-500 hover:bg-white/50 hover:text-deep-emerald'
        }
      `}
    >
      <Icon className="w-4 h-4 md:w-5 md:h-5" />
      <span className="hidden md:inline">{label}</span>
      <span className="md:hidden">{label.split(' ')[0]}</span>
    </button>
  );

  return (
    <div id="printable-surah-detail" className="h-full flex flex-col bg-transparent relative">
        
      {/* Toast Notification */}
      <div className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-deep-emerald text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center gap-2 ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <Check className="w-4 h-4" /> متن کاپی ہو گیا
      </div>

      {/* Header Area */}
      <div className="bg-white border-b border-gray-100 p-4 md:p-8 relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-islamic-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex gap-4 md:gap-6 items-center w-full md:w-auto">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-deep-emerald to-emerald-light rounded-2xl flex flex-col items-center justify-center shadow-lg text-white shrink-0">
                    <span className="text-[10px] font-amiri opacity-70">ترتیب</span>
                    <span className="text-2xl md:text-3xl font-bold font-arabic">{surah.quranOrder}</span>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl md:text-5xl font-bold font-gulzar text-deep-emerald leading-relaxed drop-shadow-sm">{surah.name}</h1>
                        <button onClick={onToggleBookmark} className="focus:outline-none transition-transform active:scale-90" title={isBookmarked ? "محفوظ شدہ سے ہٹائیں" : "محفوظ کریں"}>
                            <Bookmark className={`w-6 h-6 ${isBookmarked ? 'fill-islamic-gold text-islamic-gold' : 'text-gray-300 hover:text-islamic-gold'}`} />
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2 text-gray-500 font-amiri text-xs md:text-sm mt-2">
                        <span className={`px-3 py-1 rounded-full border ${surah.revelationType === 'Makki' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-green-50 text-green-700 border-green-200'} font-bold`}>
                            {surah.revelationType === 'Makki' ? 'مکی' : 'مدنی'}
                        </span>
                        <span className="hidden md:inline text-gray-300">•</span>
                        <span className="bg-gray-50 px-2 py-1 rounded border border-gray-200">{surah.versesCount} آیات</span>
                        <span className="hidden md:inline text-gray-300">•</span>
                        <span className="bg-gray-50 px-2 py-1 rounded border border-gray-200">{surah.rukuCount} رکوع</span>
                        <span className="hidden md:inline text-gray-300">•</span>
                        <span className="bg-gray-50 px-2 py-1 rounded border border-gray-200">پارہ {surah.juzNumber}</span>
                    </div>
                </div>
            </div>

            {/* Actions Toolbar */}
            <div className="flex gap-2 w-full md:w-auto justify-end no-print mt-4 md:mt-0">
                 {!isEditing ? (
                    <>
                        <Button variant="ghost" onClick={handleShare} className="text-gray-500 hover:bg-gray-100" title="شیئر کریں">
                            <Share2 className="w-5 h-5" />
                        </Button>
                        <Button variant="ghost" onClick={handlePrint} className="text-gray-500 hover:bg-gray-100 hidden md:flex" title="پرنٹ کریں">
                            <Printer className="w-5 h-5" />
                        </Button>
                        <Button variant="secondary" onClick={() => setIsEditing(true)} className="bg-deep-emerald hover:bg-emerald-900 text-sm font-nastaliq">
                            <Edit2 className="w-4 h-4 ml-2" /> <span className="hidden md:inline">ترمیم</span>
                        </Button>
                    </>
                 ) : (
                    <>
                        <Button variant="ghost" onClick={() => {setFormData(surah); setIsEditing(false);}} className="text-red-500 hover:bg-red-50 font-nastaliq">
                            <X className="w-5 h-5 md:ml-2" /> <span className="hidden md:inline">منسوخ</span>
                        </Button>
                        <Button variant="primary" onClick={handleSave} className="bg-islamic-gold hover:bg-islamic-gold-dark border-none text-white font-nastaliq">
                            <Save className="w-5 h-5 md:ml-2" /> <span className="hidden md:inline">محفوظ</span>
                        </Button>
                    </>
                 )}
            </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="px-4 md:px-8 mt-6 flex border-b border-gray-200 gap-2 overflow-x-auto no-scrollbar no-print shrink-0">
        <TabButton id="overview" label="تعارف و مضامین" icon={Info} />
        <TabButton id="vocabulary" label="الفاظ معنی" icon={List} />
        <TabButton id="verses" label="منتخب آیات" icon={Scroll} />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-gray-50/50">
        
        {/* Overview Tab */}
        {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 md:gap-8 animate-fadeIn max-w-5xl mx-auto">
                {/* Naming Reason Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-islamic-gold/30 transition-colors group">
                    <div className="flex items-center gap-3 mb-4 border-b border-gray-50 pb-3">
                        <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center group-hover:bg-islamic-gold/10 transition-colors"><BookOpen className="text-islamic-gold w-5 h-5" /></div>
                        <h3 className="text-2xl font-bold font-gulzar text-deep-emerald">وجہ تسمیہ</h3>
                    </div>
                    {isEditing ? (
                        <textarea 
                            className="w-full border p-3 rounded-lg font-nastaliq bg-gray-50 focus:ring-2 focus:ring-islamic-gold/20 outline-none" rows={4}
                            value={formData.namingReason}
                            onChange={(e) => setFormData({...formData, namingReason: e.target.value})}
                        />
                    ) : (
                        <p className="text-gray-700 leading-[2.4] text-justify font-nastaliq" style={{ fontSize: pSize }}>{surah.namingReason}</p>
                    )}
                </div>

                {/* Central Theme Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-islamic-gold/30 transition-colors group">
                    <div className="flex items-center gap-3 mb-4 border-b border-gray-50 pb-3">
                        <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center group-hover:bg-islamic-gold/10 transition-colors"><AlignRight className="text-islamic-gold w-5 h-5" /></div>
                        <h3 className="text-2xl font-bold font-gulzar text-deep-emerald">مرکزی موضوع</h3>
                    </div>
                    {isEditing ? (
                        <textarea 
                            className="w-full border p-3 rounded-lg font-nastaliq bg-gray-50 focus:ring-2 focus:ring-islamic-gold/20 outline-none" rows={4}
                            value={formData.centralTheme}
                            onChange={(e) => setFormData({...formData, centralTheme: e.target.value})}
                        />
                    ) : (
                        <p className="text-gray-700 leading-[2.4] text-justify font-nastaliq" style={{ fontSize: pSize }}>{surah.centralTheme}</p>
                    )}
                </div>

                {/* Virtues Card (Gradient) */}
                <div className="bg-gradient-to-br from-deep-emerald to-emerald-800 p-6 md:p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                     <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm"><Info className="text-islamic-gold-light w-5 h-5" /></div>
                        <h3 className="text-2xl font-bold font-gulzar text-white">فضیلت</h3>
                    </div>
                    {isEditing ? (
                        <textarea 
                            className="w-full border p-3 rounded-lg font-nastaliq text-gray-800 bg-white/90 focus:ring-2 focus:ring-islamic-gold/20 outline-none relative z-10" rows={4}
                            value={formData.virtues}
                            onChange={(e) => setFormData({...formData, virtues: e.target.value})}
                        />
                    ) : (
                        <p className="text-white/90 leading-[2.4] font-nastaliq relative z-10 text-justify" style={{ fontSize: pSize }}>{surah.virtues}</p>
                    )}
                </div>
            </div>
        )}

        {/* Vocabulary Tab */}
        {activeTab === 'vocabulary' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fadeIn max-w-6xl mx-auto">
                <div className="p-6 bg-cream border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-deep-emerald/5 rounded-lg"><List className="w-6 h-6 text-deep-emerald" /></div>
                        <h3 className="text-2xl font-bold font-gulzar text-deep-emerald">منتخب الفاظ کے معنی</h3>
                    </div>
                    <span className="text-sm bg-deep-emerald/10 text-deep-emerald px-4 py-1.5 rounded-full font-nastaliq font-bold border border-deep-emerald/20">
                        کل الفاظ: {formData.vocabulary.length}
                    </span>
                </div>
                
                {formData.vocabulary.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6 bg-gray-50/50">
                        {formData.vocabulary.map((vocab, idx) => (
                            <div key={idx} className="flex flex-col bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-islamic-gold/5 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:bg-islamic-gold/10"></div>
                                <div className="absolute top-2 right-2 text-islamic-gold font-bold text-xs font-amiri z-10 opacity-50">#{idx + 1}</div>
                                
                                <div className="text-center mb-3 mt-2">
                                    {isEditing ? (
                                        <input 
                                            className="w-full text-center border-b border-gray-300 focus:border-islamic-gold outline-none font-bold text-2xl font-arabic text-deep-emerald bg-transparent"
                                            value={vocab.word}
                                            onChange={(e) => {
                                                const newVocab = [...formData.vocabulary];
                                                newVocab[idx].word = e.target.value;
                                                setFormData({...formData, vocabulary: newVocab});
                                            }}
                                        />
                                    ) : (
                                        <span className="font-bold font-arabic text-deep-emerald block mb-1 drop-shadow-sm" style={{ fontSize: `calc(${pSize} * 1.6)` }}>{vocab.word}</span>
                                    )}
                                </div>
                                <div className="w-8 h-1 bg-gradient-to-r from-transparent via-islamic-gold/30 to-transparent mx-auto mb-4 rounded-full"></div>
                                <div className="text-center">
                                     {isEditing ? (
                                        <input 
                                            className="w-full text-center border-b border-gray-300 focus:border-islamic-gold outline-none text-lg text-gray-600 bg-transparent"
                                            value={vocab.meaning}
                                            onChange={(e) => {
                                                const newVocab = [...formData.vocabulary];
                                                newVocab[idx].meaning = e.target.value;
                                                setFormData({...formData, vocabulary: newVocab});
                                            }}
                                        />
                                    ) : (
                                        <span className="text-gray-700 font-nastaliq leading-relaxed text-lg" style={{ fontSize: pSize }}>{vocab.meaning}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                     <div className="p-16 text-center text-gray-400 flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4"><List className="w-10 h-10 opacity-30" /></div>
                        <p className="text-xl font-nastaliq">اس سورت کے لیے الفاظ معنی دستیاب نہیں ہیں۔</p>
                    </div>
                )}
            </div>
        )}

        {/* Verses Tab */}
        {activeTab === 'verses' && (
            <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
                {formData.translations.length > 0 ? (
                    formData.translations.map((verse, idx) => (
                        <div key={idx} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
                            {/* Verse Header */}
                            <div className="bg-gradient-to-r from-cream to-white px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                <span className="font-nastaliq font-bold text-deep-emerald bg-white px-4 py-1.5 rounded-lg border border-gray-200 shadow-sm text-sm">
                                    آیت: {verse.verseRef}
                                </span>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      className="p-2 hover:bg-gray-100 rounded-full text-gray-500"
                                      onClick={() => {
                                        navigator.clipboard.writeText(`${verse.arabic}\n\n${verse.translation}`);
                                        setShowToast(true);
                                        setTimeout(() => setShowToast(false), 2000);
                                      }}
                                      title="کاپی کریں"
                                    >
                                      <Share2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="p-6 md:p-10">
                                {/* Arabic Text */}
                                <div className="text-center mb-10 relative px-4">
                                    <span className="absolute -top-6 -left-6 text-9xl text-islamic-gold/10 font-serif select-none">“</span>
                                    {isEditing ? (
                                        <textarea 
                                            className="w-full text-center text-3xl font-arabic leading-[2.5] text-deep-emerald border rounded p-4 bg-gray-50"
                                            rows={3}
                                            value={verse.arabic}
                                            onChange={(e) => {
                                                const newTrans = [...formData.translations];
                                                newTrans[idx].arabic = e.target.value;
                                                setFormData({...formData, translations: newTrans});
                                            }}
                                        />
                                    ) : (
                                        <p className="font-arabic leading-[2.6] text-deep-emerald font-bold drop-shadow-sm break-words" dir="rtl" style={{ fontSize: arabicSize }}>
                                            {verse.arabic}
                                        </p>
                                    )}
                                    <span className="absolute -bottom-10 -right-6 text-9xl text-islamic-gold/10 font-serif rotate-180 select-none">“</span>
                                </div>

                                {/* Divider */}
                                <div className="flex items-center gap-4 my-8 opacity-20">
                                    <div className="h-px bg-gradient-to-r from-transparent via-deep-emerald to-transparent flex-1"></div>
                                    <div className="w-3 h-3 rotate-45 border-2 border-islamic-gold"></div>
                                    <div className="h-px bg-gradient-to-r from-transparent via-deep-emerald to-transparent flex-1"></div>
                                </div>

                                {/* Translation */}
                                <div className="text-right">
                                    <h4 className="font-gulzar font-bold text-islamic-gold mb-4 text-xl inline-block border-b-2 border-islamic-gold/30 pb-1">ترجمہ</h4>
                                    {isEditing ? (
                                        <textarea 
                                            className="w-full text-xl leading-loose text-gray-700 font-nastaliq border rounded p-4 bg-gray-50"
                                            rows={3}
                                            value={verse.translation}
                                            onChange={(e) => {
                                                const newTrans = [...formData.translations];
                                                newTrans[idx].translation = e.target.value;
                                                setFormData({...formData, translations: newTrans});
                                            }}
                                        />
                                    ) : (
                                        <p className="leading-[2.6] text-gray-700 font-nastaliq text-justify" style={{ fontSize: pSize }}>
                                            {verse.translation}
                                        </p>
                                    )}
                                </div>

                                {/* Tafseer if exists */}
                                {verse.tafseer && (
                                    <div className="mt-8 bg-cream/50 p-6 rounded-2xl border border-islamic-gold/20 relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-islamic-gold rounded-l-full"></div>
                                        <h4 className="font-gulzar font-bold text-deep-emerald mb-3 text-lg flex items-center gap-2">
                                            <Info className="w-5 h-5" /> تفسیر / وضاحت
                                        </h4>
                                         {isEditing ? (
                                            <textarea 
                                                className="w-full text-lg leading-loose text-gray-600 font-nastaliq border rounded p-2 bg-white"
                                                rows={2}
                                                value={verse.tafseer}
                                                onChange={(e) => {
                                                    const newTrans = [...formData.translations];
                                                    newTrans[idx].tafseer = e.target.value;
                                                    setFormData({...formData, translations: newTrans});
                                                }}
                                            />
                                        ) : (
                                            <p className="leading-[2.4] text-gray-600 font-nastaliq text-justify opacity-90" style={{ fontSize: `calc(${pSize} * 0.9)` }}>
                                                {verse.tafseer}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                     <div className="p-16 text-center text-gray-400 flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4"><Scroll className="w-10 h-10 opacity-30" /></div>
                        <p className="text-xl font-nastaliq">اس سورت کے لیے منتخب آیات دستیاب نہیں ہیں۔</p>
                    </div>
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default SurahDetail;