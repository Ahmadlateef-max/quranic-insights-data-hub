import React from 'react';

const PDFHeader = () => {
  return (
    <div className="hidden print:block text-center mb-8 border-b-2 border-islamic-gold pb-4">
      <h1 className="text-4xl font-bold font-nastaliq text-deep-emerald mb-2">جدول سورتیں قرآن مجید</h1>
      <p className="text-lg text-gray-600 font-amiri">فضائل، وجوہ تسمیہ، مرکزی مضامین اور الفاظ معنی</p>
      <div className="mt-2 text-sm text-gray-400">تیار کردہ: Quranic Insights App</div>
    </div>
  );
};

export default PDFHeader;