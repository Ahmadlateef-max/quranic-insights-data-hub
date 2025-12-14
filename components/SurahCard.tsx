import React, { useState } from 'react';
import { SurahData } from '../types';
import Button from './Button';
import { Pencil, Save, X, BookOpen, Scroll, Info, List, AlignRight } from 'lucide-react';

interface SurahCardProps {
  surah: SurahData;
  onUpdate: (updatedSurah: SurahData) => void;
}

const SurahCard: React.FC<SurahCardProps> = ({ surah, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<SurahData>(surah);

  const handleChange = (field: keyof SurahData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(surah);
    setIsEditing(false);
  };

  // Sections config for display
  const details = [
    { icon: <BookOpen className="w-5 h-5 text-islamic-gold" />, label: 'وجہ تسمیہ', key: 'namingReason' as const },
    { icon: <Info className="w-5 h-5 text-islamic-gold" />, label: 'فضیلت', key: 'virtues' as const },
    { icon: <AlignRight className="w-5 h-5 text-islamic-gold" />, label: 'مرکزی موضوع', key: 'centralTheme' as const },
  ];

  return (
    <div className="card-print bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl mb-6">
      {/* Card Header */}
      <div className="bg-deep-emerald text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-islamic-gold w-10 h-10 rounded-full flex items-center justify-center font-bold font-amiri text-deep-emerald border-2 border-white">
            {surah.quranOrder}
          </div>
          <div>
            <h2 className="text-2xl font-bold font-nastaliq">{surah.name}</h2>
            <div className="text-xs opacity-80 flex gap-2 font-amiri">
              <span>{surah.revelationType === 'Makki' ? 'مکی' : 'مدنی'}</span> •
              <span>آیات: {surah.versesCount}</span> •
              <span>رکوع: {surah.rukuCount}</span> •
              <span>پارہ: {surah.juzNumber}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 no-print">
          {isEditing ? (
            <>
              <Button size="sm" variant="primary" onClick={handleSave}>
                <Save className="w-4 h-4 ml-1" /> محفوظ
              </Button>
              <Button size="sm" variant="ghost" onClick={handleCancel} className="text-white hover:bg-white/10 hover:text-white">
                <X className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)} className="text-white hover:bg-white/10 hover:text-white">
              <Pencil className="w-4 h-4 ml-1" /> ترمیم
            </Button>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <div className="grid grid-cols-1 gap-6">
          {details.map((item) => (
            <div key={item.key} className="bg-cream/50 p-4 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-2 border-b border-islamic-gold/20 pb-2">
                {item.icon}
                <h4 className="font-bold text-deep-emerald font-amiri text-lg">{item.label}</h4>
              </div>
              {isEditing ? (
                <textarea
                  className="w-full bg-white border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-islamic-gold outline-none"
                  rows={3}
                  value={String(formData[item.key])}
                  onChange={(e) => handleChange(item.key, e.target.value)}
                />
              ) : (
                <p className="text-gray-700 leading-relaxed text-justify">{String(formData[item.key]) || '---'}</p>
              )}
            </div>
          ))}

          {/* Vocabulary Section */}
          {(surah.vocabulary.length > 0 || isEditing) && (
             <div className="mt-4">
                <div className="flex items-center gap-2 mb-3">
                  <List className="w-5 h-5 text-islamic-gold" />
                  <h4 className="font-bold text-deep-emerald font-amiri text-lg">الفاظ معنی</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-200 text-sm">
                    <thead>
                      <tr className="bg-deep-emerald/10">
                        <th className="border border-gray-300 p-2 text-deep-emerald">الفاظ</th>
                        <th className="border border-gray-300 p-2 text-deep-emerald">معنی</th>
                      </tr>
                    </thead>
                    <tbody>
                      {surah.vocabulary.map((vocab, index) => (
                         <tr key={index} className="hover:bg-gray-50">
                           <td className="border border-gray-300 p-2 text-center font-bold">{vocab.word}</td>
                           <td className="border border-gray-300 p-2 text-center">{vocab.meaning}</td>
                         </tr>
                      ))}
                      {surah.vocabulary.length === 0 && (
                        <tr><td colSpan={2} className="p-2 text-center text-gray-500">کوئی ڈیٹا موجود نہیں</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
             </div>
          )}

           {/* Translation Section */}
          {(surah.translations.length > 0) && (
             <div className="mt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Scroll className="w-5 h-5 text-islamic-gold" />
                  <h4 className="font-bold text-deep-emerald font-amiri text-lg">آیات اور ترجمہ</h4>
                </div>
                {surah.translations.map((t, i) => (
                  <div key={i} className="mb-4 bg-white border border-islamic-gold/30 rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                       <span>آیت: {t.verseRef}</span>
                    </div>
                    <p className="text-right font-amiri text-xl mb-3 leading-loose text-deep-emerald" dir="rtl">{t.arabic}</p>
                    <div className="bg-cream p-3 rounded-lg border-r-4 border-islamic-gold">
                      <p className="text-gray-800 font-bold mb-2">ترجمہ:</p>
                      <p className="text-gray-700 leading-relaxed">{t.translation}</p>
                    </div>
                    {t.tafseer && (
                       <div className="mt-2 text-sm text-gray-600 italic">
                         <span className="font-bold">تفسیر/وضاحت: </span>{t.tafseer}
                       </div>
                    )}
                  </div>
                ))}
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SurahCard;