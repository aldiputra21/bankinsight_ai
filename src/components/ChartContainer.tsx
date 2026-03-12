import React, { useRef, useCallback, useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { Download } from 'lucide-react';
import { toPng } from 'html-to-image';

interface ChartContainerProps {
  type: 'bar' | 'line' | 'pie' | 'area';
  data: any[];
  title: string;
  xAxisKey?: string;
  dataKeys: string[];
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export const ChartContainer: React.FC<ChartContainerProps> = ({
  type,
  data,
  title,
  xAxisKey = 'name',
  dataKeys
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);
  
  console.log("Rendering ChartContainer:", { type, title, dataLength: data?.length, dataKeys, isReady });

  const handleExport = useCallback(() => {
    if (chartRef.current === null) {
      return;
    }

    toPng(chartRef.current, { cacheBust: true, backgroundColor: '#ffffff' })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `${title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Failed to export chart:', err);
      });
  }, [title]);

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-80 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mt-4 flex items-center justify-center">
        <p className="text-slate-400 text-sm italic">Tidak ada data untuk ditampilkan</p>
      </div>
    );
  }

  const renderChart = () => {
    if (!dataKeys || dataKeys.length === 0) {
      return <div className="flex items-center justify-center h-full text-slate-400">Data keys tidak ditemukan</div>;
    }

    const effectiveXAxisKey = xAxisKey || (data[0] && Object.keys(data[0])[0]) || 'name';

    try {
      switch (type) {
        case 'bar':
          return (
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey={effectiveXAxisKey} 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(value) => {
                  if (typeof value !== 'number') return value;
                  return value >= 1000000 ? `${(value / 1000000).toFixed(1)}M` : value;
                }}
              />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
              {dataKeys.map((key, index) => (
                <Bar 
                  key={key} 
                  dataKey={key} 
                  fill={COLORS[index % COLORS.length]} 
                  radius={[4, 4, 0, 0]} 
                  barSize={24}
                />
              ))}
            </BarChart>
          );
        case 'line':
          return (
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey={effectiveXAxisKey} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
              {dataKeys.map((key, index) => (
                <Line 
                  key={key} 
                  type="monotone" 
                  dataKey={key} 
                  stroke={COLORS[index % COLORS.length]} 
                  strokeWidth={3}
                  dot={{ r: 4, fill: COLORS[index % COLORS.length], strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              ))}
            </LineChart>
          );
        case 'pie':
          return (
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={5}
                dataKey={dataKeys[0]}
                nameKey={effectiveXAxisKey}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          );
        case 'area':
          return (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                {dataKeys.map((key, index) => (
                  <linearGradient key={`grad-${key}`} id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0}/>
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey={effectiveXAxisKey} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
              {dataKeys.map((key, index) => (
                <Area 
                  key={key} 
                  type="monotone" 
                  dataKey={key} 
                  stroke={COLORS[index % COLORS.length]} 
                  fillOpacity={1} 
                  fill={`url(#color-${key})`} 
                  strokeWidth={3}
                />
              ))}
            </AreaChart>
          );
        default:
          return <div className="flex items-center justify-center h-full text-slate-400">Tipe grafik tidak didukung</div>;
      }
    } catch (err) {
      console.error("Chart Render Error:", err);
      return <div className="flex items-center justify-center h-full text-red-400">Gagal merender grafik</div>;
    }
  };

  return (
    <div 
      ref={chartRef}
      className="w-full bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/50 mt-4 overflow-hidden flex flex-col group relative"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <div className="w-1.5 h-4 bg-indigo-500 rounded-full" />
          {title}
        </h3>
        <button
          onClick={handleExport}
          className="p-2 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
          title="Export as PNG"
        >
          <Download size={16} />
        </button>
      </div>
      <div className="h-[280px] w-full min-h-[280px] relative block">
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {isReady && (
          <ResponsiveContainer width="99%" height="100%" minWidth={0} debounce={50}>
            {renderChart()}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
