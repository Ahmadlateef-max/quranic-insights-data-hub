import React, { useState, useEffect } from 'react';
import { initialSurahData } from './data';
import { SurahData, ViewMode, AppSettings } from './types';
import SurahList from './components/SurahList';
import SurahDetail from './components/SurahDetail';
import DashboardStats from './components/DashboardStats';
import { Search, Home, Menu, Settings, Bookmark, Clock, X, Type } from 'lucide-react';

function App() {
  // --- State Management ---
  const [surahs, setSurahs] = useState<SurahData[]>(initialSurahData);
  const [selectedSurahId, setSelectedSurahId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Default closed on mobile
  const [searchTerm, setSearchTerm] = useState('');
  
  // Persistent State (Simulated with useState lazy init, would use useEffect for saving)
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    const saved = localStorage.getItem('quran_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('quran_settings');
    return saved ? JSON.parse(saved) : { fontSize: 1.2, themeMode: 'sepia', showTranslation: true };
  });

  const [lastReadId, setLastReadId] = useState<number | null>(() => {
    const saved = localStorage.getItem('quran_last_read');
    return saved ? Number(saved) : null;
  });

  // --- Side Effects ---
  useEffect(() => {
    localStorage.setItem('quran_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('quran_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (selectedSurahId) {
      localStorage.setItem('quran_last_read', String(selectedSurahId));
      setLastReadId(selectedSurahId);
    }
  }, [selectedSurahId]);

  // --- Handlers ---
  const handleUpdateSurah = (updatedSurah: SurahData) => {
    setSurahs(prev => prev.map(s => s.id === updatedSurah.id ? updatedSurah : s));
  };

  const navigateToSurah = (id: number) => {
    setSelectedSurahId(id);
    setViewMode(ViewMode.DETAIL);
    setSidebarOpen(false); // Close sidebar on mobile selection
  };

  const toggleBookmark = (id: number) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const selectedSurah = surahs.find(s => s.id === selectedSurahId);

  // --- Render Helpers ---
  const SidebarOverlay = () => (
    sidebarOpen ? (
      <div 
        className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm transition-opacity"
        onClick={() => setSidebarOpen(false)}
      />
    ) : null
  );

  return (
    <div className={`flex h-screen overflow-hidden ${settings.themeMode === 'sepia' ? 'bg-[#f3f0e6]' : 'bg-white'} text-gray-800 font-nastaliq`}>
      <SidebarOverlay />
      
      {/* Sidebar Navigation */}
      <aside 
        className={`
            fixed md:relative z-30 h-full bg-white border-l border-islamic-gold/20 shadow-2xl md:shadow-none transition-all duration-300 ease-in-out
            ${sidebarOpen ? 'w-80 translate-x-0' : 'w-80 translate-x-full md:translate-x-0 md:w-80'}
            right-0
        `}
      >
        <div className="h-full flex flex-col">
            {/* Sidebar Header */}
            <div className="p-6 bg-gradient-to-br from-deep-emerald to-emerald-light text-white flex flex-col items-center justify-center relative shadow-md">
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="absolute top-4 left-4 md:hidden text-white/80 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="w-16 h-16 bg-islamic-gold rounded-full flex items-center justify-center mb-3 shadow-lg border-2 border-white/20">
                    <span className="font-arabic text-3xl font-bold pt-2">﷽</span>
                </div>
                <h1 className="text-xl font-gulzar font-bold tracking-wide">قرآنی انسائٹس</h1>
                <p className="text-xs text-white/60 font-amiri mt-1">پریمیم ایڈیشن v2.1</p>
            </div>
            
            {/* Search Area */}
            <div className="p-4 bg-cream border-b border-gray-100">
                <div className="relative group">
                    <input 
                        type="text" 
                        placeholder="سورت تلاش کریں..." 
                        className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:border-islamic-gold focus:ring-2 focus:ring-islamic-gold/20 outline-none text-sm font-nastaliq transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute right-3 top-3.5 w-4 h-4 text-gray-400 group-focus-within:text-islamic-gold transition-colors" />
                </div>
            </div>

            {/* List Component */}
            <div className="flex-1 overflow-hidden">
                <SurahList 
                    surahs={surahs} 
                    selectedId={selectedSurahId} 
                    onSelect={navigateToSurah}
                    searchTerm={searchTerm}
                    bookmarks={bookmarks}
                />
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-4 md:px-6 z-20 sticky top-0">
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-deep-emerald md:hidden"
                >
                    <Menu className="w-6 h-6" />
                </button>
                
                <button 
                    onClick={() => {
                      setSelectedSurahId(null);
                      setViewMode(ViewMode.DASHBOARD);
                    }}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-full transition-all font-amiri font-bold text-sm md:text-base
                        ${viewMode === ViewMode.DASHBOARD ? 'bg-deep-emerald text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}
                    `}
                >
                    <Home className="w-4 h-4" /> 
                    <span className="hidden sm:inline">ڈیش بورڈ</span>
                </button>

                {lastReadId && (
                  <button
                    onClick={() => navigateToSurah(lastReadId)}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs md:text-sm bg-islamic-gold/10 text-islamic-gold-dark rounded-full hover:bg-islamic-gold/20 transition-colors font-amiri font-bold"
                  >
                    <Clock className="w-3 h-3" />
                    <span className="hidden sm:inline">آخری پڑھی گئی:</span>
                    {surahs.find(s => s.id === lastReadId)?.name}
                  </button>
                )}
            </div>

            <div className="flex items-center gap-2">
                 <button 
                    onClick={() => setViewMode(viewMode === ViewMode.SETTINGS ? ViewMode.DASHBOARD : ViewMode.SETTINGS)}
                    className={`p-2 rounded-full transition-all ${viewMode === ViewMode.SETTINGS ? 'bg-gray-200 text-deep-emerald' : 'hover:bg-gray-100 text-gray-500'}`}
                    title="ترتیبات"
                 >
                    <Settings className="w-5 h-5" />
                 </button>
            </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-hidden relative">
            
            {/* Dashboard View */}
            {viewMode === ViewMode.DASHBOARD && (
                <div className="h-full overflow-y-auto p-4 md:p-8 custom-scrollbar">
                    <div className="max-w-6xl mx-auto animate-fadeIn">
                        <div className="text-center mb-8 md:mb-12">
                            <h2 className="text-3xl md:text-5xl font-bold font-gulzar text-deep-emerald mb-4 leading-normal drop-shadow-sm">
                                قرآن مجید کی سورتوں کا تحقیقی مطالعہ
                            </h2>
                            <p className="text-lg md:text-xl text-gray-600 font-nastaliq max-w-2xl mx-auto leading-relaxed">
                                علم میں اضافے کے لیے ایک جدید اور خوبصورت پلیٹ فارم۔ سورتوں کے فضائل، مرکزی مضامین اور تفسیر کا مطالعہ کریں۔
                            </p>
                        </div>

                        {/* Stats Section */}
                        <DashboardStats data={surahs} />

                        {/* Bookmarks Section (if any) */}
                        {bookmarks.length > 0 && (
                          <div className="mt-8 mb-8">
                            <div className="flex items-center gap-2 mb-4 border-b border-islamic-gold/30 pb-2">
                              <Bookmark className="text-islamic-gold fill-islamic-gold w-5 h-5" />
                              <h3 className="text-2xl font-bold font-nastaliq text-deep-emerald">محفوظ شدہ سورتیں</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {surahs.filter(s => bookmarks.includes(s.id)).map(surah => (
                                <div 
                                    key={surah.id}
                                    onClick={() => navigateToSurah(surah.id)}
                                    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer border-r-4 border-islamic-gold flex items-center gap-4"
                                >
                                    <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center font-bold font-arabic text-islamic-gold">{surah.quranOrder}</div>
                                    <h4 className="text-xl font-gulzar text-gray-800">{surah.name}</h4>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* All Surahs Grid (Quick Access) */}
                        <div className="mt-12">
                            <h3 className="text-2xl font-bold font-nastaliq text-deep-emerald mb-6 border-b border-islamic-gold/30 pb-2 inline-block">سورتوں کا انتخاب</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {surahs.map(surah => (
                                    <div 
                                        key={surah.id}
                                        onClick={() => navigateToSurah(surah.id)}
                                        className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-transparent hover:border-islamic-gold/30 group"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-islamic-gold font-bold border border-islamic-gold/20 group-hover:bg-islamic-gold group-hover:text-white transition-colors shadow-inner">
                                                {surah.quranOrder}
                                            </div>
                                            <span className={`text-xs font-amiri px-2 py-1 rounded border ${surah.revelationType === 'Makki' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                                              {surah.revelationType === 'Makki' ? 'مکی' : 'مدنی'}
                                            </span>
                                        </div>
                                        <h4 className="text-2xl font-gulzar text-deep-emerald mb-2 group-hover:text-islamic-gold-dark transition-colors">{surah.name}</h4>
                                        <p className="text-sm text-gray-500 font-nastaliq line-clamp-2 h-10 leading-relaxed opacity-80">{surah.centralTheme}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Detail View */}
            {viewMode === ViewMode.DETAIL && selectedSurah && (
                <SurahDetail 
                  surah={selectedSurah} 
                  onUpdate={handleUpdateSurah} 
                  isBookmarked={bookmarks.includes(selectedSurah.id)}
                  onToggleBookmark={() => toggleBookmark(selectedSurah.id)}
                  settings={settings}
                />
            )}

            {/* Settings View */}
            {viewMode === ViewMode.SETTINGS && (
              <div className="h-full flex items-center justify-center p-4 bg-white/50 backdrop-blur-sm">
                <div className="bg-white max-w-lg w-full p-8 rounded-3xl shadow-2xl border border-gray-100 animate-fadeIn">
                  <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="bg-islamic-gold/10 p-3 rounded-full">
                        <Type className="w-8 h-8 text-islamic-gold" />
                    </div>
                    <h2 className="text-3xl font-nastaliq font-bold text-deep-emerald">ایپ کی ترتیبات</h2>
                  </div>
                  
                  <div className="space-y-8">
                    {/* Font Size Control */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <label className="block text-right font-amiri font-bold text-gray-700 mb-4 text-lg">حروف کا سائز (Text Size)</label>
                      <div className="px-2">
                        <input 
                            type="range" 
                            min="1" 
                            max="2" 
                            step="0.1" 
                            value={settings.fontSize}
                            onChange={(e) => setSettings({...settings, fontSize: parseFloat(e.target.value)})}
                            className="w-full accent-islamic-gold h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      <div className="flex justify-between text-sm text-gray-500 mt-3 font-amiri px-1">
                        <span>چھوٹا (Small)</span>
                        <span className="font-bold text-islamic-gold">{Math.round(settings.fontSize * 100)}%</span>
                        <span>بڑا (Large)</span>
                      </div>
                      <div className="mt-4 text-center">
                        <p className="text-gray-600 font-nastaliq transition-all" style={{ fontSize: `${settings.fontSize}rem` }}>
                            نمونہ متن: اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔
                        </p>
                      </div>
                    </div>

                    {/* Theme Toggle */}
                    <div>
                      <label className="block text-right font-amiri font-bold text-gray-700 mb-3 text-lg">تھیم (Theme)</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button 
                          onClick={() => setSettings({...settings, themeMode: 'sepia'})}
                          className={`py-4 rounded-xl border-2 font-nastaliq transition-all flex flex-col items-center gap-2 ${settings.themeMode === 'sepia' ? 'border-islamic-gold bg-[#f3f0e6] text-deep-emerald ring-2 ring-islamic-gold/20' : 'border-gray-200 bg-[#f3f0e6] text-gray-400 opacity-60 hover:opacity-100'}`}
                        >
                          <div className="w-6 h-6 rounded-full bg-islamic-gold"></div>
                          <span className="text-lg">کاغذ (Sepia)</span>
                        </button>
                        <button 
                          onClick={() => setSettings({...settings, themeMode: 'light'})}
                          className={`py-4 rounded-xl border-2 font-nastaliq transition-all flex flex-col items-center gap-2 ${settings.themeMode === 'light' ? 'border-deep-emerald bg-white text-deep-emerald ring-2 ring-deep-emerald/20' : 'border-gray-200 bg-white text-gray-400 opacity-60 hover:opacity-100'}`}
                        >
                          <div className="w-6 h-6 rounded-full bg-gray-200 border border-gray-300"></div>
                          <span className="text-lg">سفید (Light)</span>
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={() => setViewMode(selectedSurahId ? ViewMode.DETAIL : ViewMode.DASHBOARD)}
                      className="w-full bg-deep-emerald text-white font-amiri font-bold py-4 rounded-xl hover:bg-emerald-900 transition-colors shadow-lg text-lg flex items-center justify-center gap-2"
                    >
                      <Check className="w-5 h-5" /> تبدیلیاں محفوظ کریں
                    </button>
                  </div>
                </div>
              </div>
            )}
        </main>

      </div>
    </div>
  );
}

// Helper icon component for Settings view
function Check(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="20 6 9 17 4 12" />
        </svg>
    )
}

export default App;