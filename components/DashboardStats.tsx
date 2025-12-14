import React from 'react';
import { SurahData } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';

interface DashboardStatsProps {
  data: SurahData[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ data }) => {
  // Prepare Data for Charts
  const makkiCount = data.filter(s => s.revelationType === 'Makki').length;
  const madaniCount = data.filter(s => s.revelationType === 'Madani').length;
  
  const pieData = [
    { name: 'Makki', value: makkiCount },
    { name: 'Madani', value: madaniCount },
  ];

  const COLORS = ['#C5A059', '#0F3D3E'];

  // Top 5 Surahs by Verse Count
  const barData = [...data]
    .sort((a, b) => b.versesCount - a.versesCount)
    .slice(0, 7) // Showing top 7
    .map(s => ({
      name: s.name.replace('سُورَةُ', '').trim(),
      Verses: s.versesCount,
      Rukus: s.rukuCount
    }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 no-print">
      {/* Revelation Types Pie Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-deep-emerald mb-4 text-center font-amiri">تقسیم نزول (مکی بمقابلہ مدنی)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [value, 'سورتیں']} contentStyle={{textAlign: 'right'}} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Verses Count Bar Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-deep-emerald mb-4 text-center font-amiri">آیات اور رکوع کی تعداد (منتخب سورتیں)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={100} tick={{fontFamily: 'Noto Nastaliq Urdu'}} />
              <Tooltip cursor={{fill: '#f4ebd0'}} contentStyle={{textAlign: 'right', fontFamily: 'Noto Nastaliq Urdu'}} />
              <Legend />
              <Bar dataKey="Verses" name="آیات" fill="#C5A059" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Rukus" name="رکوع" fill="#0F3D3E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;