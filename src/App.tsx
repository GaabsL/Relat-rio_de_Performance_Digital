/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, AlertCircle, ArrowDownRight, ArrowUpRight, Facebook, Info, Instagram, Calendar, FileSpreadsheet, Target, Award, TrendingUp, MousePointerClick, BarChart3, Eye, Filter, ListFilter, SlidersHorizontal, Sparkles, ShoppingBag, HeartHandshake, Flame } from 'lucide-react';
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { DETAILED_TABLE_DATA, TableRow } from './data';

const CATEGORY_DATA: Record<'abril' | 'maio' | 'junho' | 'julho' | 'agosto', Array<{ name: string; alcance: number; visualizacoes: number; interacoes: number; taxa: number; cliques: number }>> = {
  abril: [
    { name: 'Influenciador', alcance: 6240659, visualizacoes: 6042645, interacoes: 418998, taxa: 6.71, cliques: 661 },
    { name: 'Ofertas', alcance: 2474256, visualizacoes: 3305959, interacoes: 135187, taxa: 5.46, cliques: 103540 },
    { name: 'Facilidades', alcance: 1792129, visualizacoes: 2310968, interacoes: 62532, taxa: 3.49, cliques: 39486 },
    { name: 'Relacional', alcance: 2586566, visualizacoes: 3480890, interacoes: 59840, taxa: 2.31, cliques: 30177 },
    { name: 'Institucional', alcance: 513763, visualizacoes: 644481, interacoes: 11343, taxa: 2.21, cliques: 5878 },
  ],
  maio: [
    { name: 'Ofertas', alcance: 2598431, visualizacoes: 3662671, interacoes: 107367, taxa: 4.13, cliques: 76791 },
    { name: 'Influenciador', alcance: 2606875, visualizacoes: 2625339, interacoes: 105705, taxa: 4.05, cliques: 630 },
    { name: 'Facilidades', alcance: 1248160, visualizacoes: 1739925, interacoes: 42244, taxa: 3.38, cliques: 28818 },
    { name: 'Institucional', alcance: 785648, visualizacoes: 1085174, interacoes: 13540, taxa: 1.72, cliques: 5831 },
    { name: 'Relacional', alcance: 3862941, visualizacoes: 5711214, interacoes: 66173, taxa: 1.71, cliques: 14603 },
    { name: 'Patrocínio', alcance: 60318, visualizacoes: 71473, interacoes: 633, taxa: 1.05, cliques: 528 }
  ],
  junho: [
    { name: 'Ofertas', alcance: 1633037, visualizacoes: 2138567, interacoes: 93655, taxa: 5.73, cliques: 48494 },
    { name: 'Promoção', alcance: 175363, visualizacoes: 212004, interacoes: 6948, taxa: 3.96, cliques: 1666 },
    { name: 'Facilidades', alcance: 469806, visualizacoes: 580825, interacoes: 18339, taxa: 3.90, cliques: 7372 },
    { name: 'Institucional', alcance: 920157, visualizacoes: 1253418, interacoes: 19349, taxa: 2.10, cliques: 8368 },
    { name: 'Entretenimento', alcance: 221289, visualizacoes: 386404, interacoes: 3360, taxa: 1.52, cliques: 0 },
    { name: 'Influenciador', alcance: 387011, visualizacoes: 427154, interacoes: 4843, taxa: 1.25, cliques: 0 },
    { name: 'Relacional', alcance: 2376248, visualizacoes: 2824160, interacoes: 23348, taxa: 0.98, cliques: 5633 },
    { name: 'Wallpaper', alcance: 5810, visualizacoes: 8790, interacoes: 104, taxa: 1.79, cliques: 0 },
    { name: 'Patrocínio', alcance: 101587, visualizacoes: 111609, interacoes: 625, taxa: 0.62, cliques: 0 }
  ],
  julho: [
    { name: 'Ofertas', alcance: 4026585, visualizacoes: 5119539, interacoes: 160770, taxa: 3.99, cliques: 98603 },
    { name: 'Relacional', alcance: 3711995, visualizacoes: 5209573, interacoes: 44487, taxa: 1.20, cliques: 16533 },
    { name: 'Facilidades', alcance: 1699887, visualizacoes: 2097238, interacoes: 50302, taxa: 2.96, cliques: 32503 },
    { name: 'Institucional', alcance: 1692934, visualizacoes: 2036032, interacoes: 35859, taxa: 2.12, cliques: 16168 },
    { name: 'Patrocínio', alcance: 1202895, visualizacoes: 1560402, interacoes: 31942, taxa: 2.66, cliques: 0 },
    { name: 'Influenciador', alcance: 825494, visualizacoes: 937129, interacoes: 7597, taxa: 0.92, cliques: 253 },
    { name: 'Cozinha Assaí', alcance: 12001, visualizacoes: 14321, interacoes: 121, taxa: 1.01, cliques: 0 }
  ],
  agosto: [
    { name: 'Ofertas', alcance: 2253225, visualizacoes: 3170388, interacoes: 86084, taxa: 3.82, cliques: 50798 },
    { name: 'Influenciador', alcance: 1613192, visualizacoes: 2200039, interacoes: 112481, taxa: 6.97, cliques: 18809 },
    { name: 'Institucional', alcance: 1344711, visualizacoes: 1723448, interacoes: 32716, taxa: 2.43, cliques: 19183 },
    { name: 'Facilidades', alcance: 1114706, visualizacoes: 1477515, interacoes: 36657, taxa: 3.29, cliques: 20864 },
    { name: 'Patrocínio', alcance: 430308, visualizacoes: 710732, interacoes: 7096, taxa: 1.65, cliques: 2406 },
    { name: 'Relacional', alcance: 197143, visualizacoes: 320140, interacoes: 1240, taxa: 0.63, cliques: 0 }
  ]
};

const LINK_CLICKS_TREND = [
  { name: 'Abril', 'Cliques no Link': 155498, 'Cliques no Site': 24244, Total: 179742 },
  { name: 'Maio', 'Cliques no Link': 110573, 'Cliques no Site': 16628, Total: 127201 },
  { name: 'Junho', 'Cliques no Link': 90387, 'Cliques no Site': 0, Total: 90387 },
  { name: 'Julho', 'Cliques no Link': 164060, 'Cliques no Site': 0, Total: 164060 },
  { name: 'Agosto', 'Cliques no Link': 112060, 'Cliques no Site': 0, Total: 112060 }
];

const CustomChartTooltip = ({ active, payload, label, isPercentage = false }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-lg">
        <p className="text-xs font-black text-[#004B8D] mb-1.5 uppercase tracking-wider">{label}</p>
        {payload.map((pld: any, index: number) => (
          <div key={index} className="flex items-center gap-3 justify-between text-xs my-0.5">
            <span className="text-slate-500 font-medium" style={{ color: pld.color }}>
              {pld.name}:
            </span>
            <span className="font-bold text-slate-900">
              {isPercentage ? `${pld.value.toFixed(2).replace('.', ',')}%` : pld.value.toLocaleString('pt-BR')}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PostDetail = ({ network, date, title, reach, interactions, engagement, highlight = false }: any) => {
  const isInsta = network.includes('Insta');
  return (
    <div className={`p-3 border-b border-slate-100 last:border-0 rounded-xl mb-1 transition-colors ${highlight ? 'bg-orange-50/50 border border-orange-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent hover:border-slate-100'}`}>
       <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2">
         <div>
           <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
             {isInsta ? <Instagram className="w-3 h-3 text-pink-600"/> : <Facebook className="w-3 h-3 text-blue-600"/>}
             {network} • {date}
           </div>
           {title && <div className={`text-xs font-bold mt-1 ${highlight ? 'text-[#F37021]' : 'text-[#004B8D]'}`}>{title}</div>}
         </div>
         <div className="flex gap-4 text-left xl:text-right mt-1 xl:mt-0 justify-between xl:justify-end">
           <div>
             <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Alcance</div>
             <div className="text-[12px] font-bold text-slate-900">{reach}</div>
           </div>
           <div>
             <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Interações</div>
             <div className="text-[12px] font-bold text-slate-900">{interactions}</div>
           </div>
           <div className="min-w-[45px]">
             <div className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Eng.</div>
             <div className={`text-[12px] font-bold ${highlight ? 'text-[#F37021]' : 'text-slate-900'}`}>{engagement}</div>
           </div>
         </div>
       </div>
    </div>
  );
};

const MetricCard = ({ label, value, compareText, change, trend, unavailable, extra, colSpan = false, darkMode = false }: any) => {
  if (unavailable) {
    return (
      <div className={`bg-[image:repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(226,232,240,0.3)_5px,rgba(226,232,240,0.3)_10px)] border border-slate-200 rounded-[12px] p-3 h-full flex flex-col items-center justify-center text-center space-y-1 transition-all duration-200 ${colSpan ? 'col-span-2' : ''}`}>
        <span className="text-[10px] font-bold leading-tight text-slate-500 uppercase flex items-center justify-center gap-1"><AlertCircle className="w-3 h-3" /> {label}</span>
        <span className="text-[10px] font-medium leading-tight text-slate-400 italic">Métrica indisponível nesta extração</span>
      </div>
    );
  }

  const bgClasses = darkMode ? 'bg-[#003B70] border border-[#002f5a] text-white shadow-sm' : 'bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm';
  const labelClasses = darkMode ? 'text-blue-200' : 'text-slate-500';
  const subValueClasses = darkMode ? 'text-blue-300' : 'text-slate-400';

  return (
    <div className={`${bgClasses} rounded-[12px] p-3 md:p-4 h-full flex flex-col justify-between transition-all duration-200 ${colSpan ? 'col-span-2' : ''}`}>
      <div className={`text-[10px] font-bold uppercase tracking-wide mb-2 ${labelClasses}`}>{label}</div>
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <div className={`text-2xl md:text-3xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-[#004B8D]'}`}>{value}</div>
        </div>
        {(compareText || change) && (
          <div className="text-right flex flex-col items-end justify-end h-full gap-1 ml-2">
            {change && (
              <>
              {trend === 'up' && (
                <div className="inline-flex items-center text-[#16a34a] bg-green-50 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border border-green-100">
                  <ArrowUpRight className="w-3 h-3 mr-0.5 stroke-[3]" />
                  {change}
                </div>
              )}
              {trend === 'down' && (
                <div className="inline-flex items-center text-[#DC2626] bg-[#FEE2E2] px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide border border-red-100">
                  <ArrowDownRight className="w-3 h-3 mr-0.5 stroke-[3]" />
                  {change}
                </div>
              )}
              </>
            )}
            {compareText && <div className={`text-[9px] uppercase ${subValueClasses} font-semibold pt-0.5`}>{compareText}</div>}
          </div>
        )}
      </div>
      {extra && <div className={`mt-3 pt-2 text-center border-t text-[10px] italic ${darkMode ? 'border-[#004B8D] text-blue-200' : 'border-slate-100 text-slate-500'}`}>{extra}</div>}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'abril' | 'maio' | 'junho' | 'julho' | 'agosto'>('agosto');
  const [selectedNetwork, setSelectedNetwork] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [tableSortField, setTableSortField] = useState<keyof TableRow | null>('reach');
  const [tableSortAsc, setTableSortAsc] = useState<boolean>(false);

  // Filter data by current active tab (month), selected network, and selected category
  const filteredTableData = DETAILED_TABLE_DATA.filter((row) => {
    const matchesMonth = row.month === activeTab;
    const matchesNetwork = selectedNetwork === 'all' || row.network === selectedNetwork;
    const matchesCategory = selectedCategory === 'all' || row.category === selectedCategory;
    return matchesMonth && matchesNetwork && matchesCategory;
  });

  // Unique lists for current month's networks and categories to populate the dropdowns
  const availableNetworks = Array.from(new Set(DETAILED_TABLE_DATA.filter(row => row.month === activeTab).map(row => row.network)));
  const availableCategories = Array.from(new Set(DETAILED_TABLE_DATA.filter(row => row.month === activeTab).map(row => row.category))).sort();

  // Sort logic
  const sortedTableData = [...filteredTableData].sort((a, b) => {
    if (!tableSortField) return 0;
    const valA = a[tableSortField];
    const valB = b[tableSortField];
    
    if (typeof valA === 'number' && typeof valB === 'number') {
      return tableSortAsc ? valA - valB : valB - valA;
    }
    
    // String comparison
    const strA = String(valA).toLowerCase();
    const strB = String(valB).toLowerCase();
    if (strA < strB) return tableSortAsc ? -1 : 1;
    if (strA > strB) return tableSortAsc ? 1 : -1;
    return 0;
  });

  const handleSort = (field: keyof TableRow) => {
    if (tableSortField === field) {
      setTableSortAsc(!tableSortAsc);
    } else {
      setTableSortField(field);
      setTableSortAsc(false); // default descending
    }
  };

  const totalPosts = filteredTableData.reduce((acc, row) => acc + row.posts, 0);
  const totalReach = filteredTableData.reduce((acc, row) => acc + row.reach, 0);
  const totalViews = filteredTableData.reduce((acc, row) => acc + row.views, 0);
  const totalInteractions = filteredTableData.reduce((acc, row) => acc + row.interactions, 0);
  const totalClicks = filteredTableData.reduce((acc, row) => acc + row.clicks, 0);
  const avgEngagementRate = totalReach > 0 ? (totalInteractions / totalReach) * 100 : 0;

  const monthLabel = {
    abril: 'Abril',
    maio: 'Maio',
    junho: 'Junho',
    julho: 'Julho',
    agosto: 'Agosto'
  }[activeTab];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans p-4 md:p-6 lg:h-screen lg:overflow-hidden flex flex-col">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-4 md:gap-6 h-full">
        {/* Header - Assaí Corporate Colors */}
        <header className="flex flex-col border-b border-slate-300 pb-4 md:pb-6 shrink-0 gap-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#004B8D] tracking-tight">Relatório de Performance Digital</h1>
              <p className="text-[#F37021] font-bold text-sm tracking-wide uppercase flex items-center">
                Dashboard Executivo • Consolidado 2026 (Abril a Agosto)
              </p>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto flex-col md:flex-row">
              <div className="flex bg-slate-200/60 p-1 rounded-xl border border-slate-200 shadow-inner w-full md:w-auto overflow-x-auto">
                <button 
                  onClick={() => setActiveTab('abril')}
                  className={`flex-1 md:flex-none px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'abril' ? 'bg-[#004B8D] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Abril
                </button>
                <button 
                  onClick={() => setActiveTab('maio')}
                  className={`flex-1 md:flex-none px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'maio' ? 'bg-[#F37021] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Maio
                </button>
                <button 
                  onClick={() => setActiveTab('junho')}
                  className={`flex-1 md:flex-none px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'junho' ? 'bg-[#004B8D] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Junho
                </button>
                <button 
                  onClick={() => setActiveTab('julho')}
                  className={`flex-1 md:flex-none px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'julho' ? 'bg-[#F37021] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Julho
                </button>
                <button 
                  onClick={() => setActiveTab('agosto')}
                  className={`flex-1 md:flex-none px-3.5 py-2 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'agosto' ? 'bg-[#004B8D] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Agosto
                </button>
              </div>
              <a 
                href="https://docs.google.com/spreadsheets/d/1e5fTK5G7JCLoE4-LvXDi5sA7bmJ8OFkK6d61FCl5TeI/edit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#107C41] hover:bg-[#0f6b38] text-white text-xs md:text-sm font-bold rounded-xl transition-all shadow-sm w-full md:w-auto shrink-0"
              >
                <FileSpreadsheet className="w-4 h-4" /> Base Excel
              </a>
            </div>
          </div>
        </header>

        <main className="flex-1 lg:overflow-y-auto pb-6 pr-2 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Facebook Section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded text-white bg-[#1877F2] flex items-center gap-1.5 shadow-sm">
                <Facebook className="w-4 h-4" /> Facebook
              </span>
              <h2 className="text-sm font-bold text-[#004B8D] uppercase tracking-wide">Visão Geral • {monthLabel} 2026</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {activeTab === 'abril' && (
                <>
                  <MetricCard colSpan={true} label="Alcance Total" value="422.997" />
                  <MetricCard label="Engajamento (Interações)" value="5.642" />
                  <MetricCard label="Taxa de Engajamento" value="1,30%" />
                  <MetricCard label="Comentários" value="317" />
                  <MetricCard label="Reações (Curtidas)" value="4.325" />
                  <MetricCard label="Nº de Vídeos" value="24" />
                  <MetricCard label="Nº de Fotos (Carrosséis)" value="17" />
                  <MetricCard colSpan={true} label="Nº de Links" value="41" extra="100% das publicações continham links direcionais" />
                </>
              )}
              {activeTab === 'maio' && (
                <>
                  <MetricCard colSpan={true} label="Alcance Total" value="893.918" trend="up" change="+111%" compareText="vs Abril" />
                  <MetricCard label="Engajamento (Interações)" value="8.379" trend="up" change="+48%" compareText="vs Abril" />
                  <MetricCard label="Taxa de Engajamento" value="1,04%" />
                  <MetricCard label="Comentários" value="718" />
                  <MetricCard label="Reações (Curtidas)" value="7.308" />
                  <MetricCard label="Nº de Vídeos" value="28" />
                  <MetricCard label="Nº de Fotos (Carrosséis)" value="20" />
                  <MetricCard colSpan={true} label="Nº de Links" value="48" extra="100% das publicações continham links direcionais" />
                </>
              )}
              {activeTab === 'junho' && (
                <>
                  <MetricCard colSpan={true} label="Alcance Total" value="251.410" trend="down" change="-72%" compareText="vs Maio" />
                  <MetricCard label="Engajamento (Interações)" value="7.678" trend="down" change="-8,4%" compareText="vs Maio" />
                  <MetricCard label="Taxa de Engajamento" value="2,15%" />
                  <MetricCard label="Comentários" value="182" />
                  <MetricCard label="Reações (Curtidas)" value="8.267" />
                  <MetricCard label="Nº de Vídeos" value="11" />
                  <MetricCard label="Nº de Fotos (Carrosséis)" value="8" />
                  <MetricCard colSpan={true} label="Nº de Links" value="26" extra="100% das publicações continham links direcionais" />
                </>
              )}
              {activeTab === 'julho' && (
                <>
                  <MetricCard colSpan={true} label="Alcance Total" value="463.885" trend="up" change="+84,5%" compareText="vs Junho" />
                  <MetricCard label="Engajamento (Interações)" value="9.942" trend="up" change="+29,5%" compareText="vs Junho" />
                  <MetricCard label="Taxa de Engajamento" value="2,14%" />
                  <MetricCard label="Comentários" value="228" />
                  <MetricCard label="Reações (Curtidas)" value="9.714" />
                  <MetricCard label="Nº de Vídeos" value="24" />
                  <MetricCard label="Nº de Fotos (Carrosséis)" value="37" />
                  <MetricCard colSpan={true} label="Nº de Links" value="61" extra="100% das publicações continham links direcionais" />
                </>
              )}
              {activeTab === 'agosto' && (
                <>
                  <MetricCard colSpan={true} label="Alcance Total" value="285.677" trend="down" change="-38,4%" compareText="vs Julho" />
                  <MetricCard label="Engajamento (Interações)" value="9.874" trend="down" change="-0,7%" compareText="vs Julho" />
                  <MetricCard label="Taxa de Engajamento" value="1,54%" />
                  <MetricCard label="Comentários" value="161" />
                  <MetricCard label="Reações (Curtidas)" value="9.713" />
                  <MetricCard label="Nº de Vídeos" value="12" />
                  <MetricCard label="Nº de Fotos (Carrosséis)" value="20" />
                  <MetricCard colSpan={true} label="Nº de Links" value="32" extra="100% das publicações continham links direcionais" />
                </>
              )}
            </div>
          </section>

          {/* Instagram Section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded text-white bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center gap-1.5 shadow-sm">
                <Instagram className="w-4 h-4" /> Instagram
              </span>
              <h2 className="text-sm font-bold text-[#004B8D] uppercase tracking-wide">Feed + Stories • {monthLabel} 2026</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {activeTab === 'abril' && (
                <>
                  <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" value="13.184.376" />
                  <MetricCard colSpan={true} label="Interações Totais" value="682.258" />
                  
                  <MetricCard label="Interações (Feed)" value="451.687" />
                  <MetricCard label="Interações (Stories)" value="230.571" />
                  
                  <MetricCard label="Tax. Engajamento (Feed)" value="1,24%" />
                  <MetricCard label="Tax. Engajamento (Stories)" value="6,83%" />

                  <MetricCard label="Nº de Posts (Feed)" value="87" />
                  <MetricCard label="Nº de Stories" value="36" />
                </>
              )}
              {activeTab === 'maio' && (
                <>
                  <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" value="10.290.083" />
                  <MetricCard colSpan={true} label="Interações Totais" value="323.997" />
                  
                  <MetricCard label="Interações (Feed)" value="165.712" />
                  <MetricCard label="Interações (Stories)" value="158.285" />
                  
                  <MetricCard label="Tax. Engajamento (Feed)" value="1,10%" />
                  <MetricCard label="Tax. Engajamento (Stories)" value="4,51%" />

                  <MetricCard label="Nº de Posts (Feed)" value="77" />
                  <MetricCard label="Nº de Stories" value="53" />
                </>
              )}
              {activeTab === 'junho' && (
                <>
                  <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" value="6.106.095" trend="down" change="-41%" compareText="vs Maio" />
                  <MetricCard colSpan={true} label="Interações Totais" value="162.901" trend="down" change="-50%" compareText="vs Maio" />
                  
                  <MetricCard label="Interações (Feed)" value="26.823" />
                  <MetricCard label="Interações (Stories)" value="136.078" />
                  
                  <MetricCard label="Tax. Engajamento (Feed)" value="0,98%" />
                  <MetricCard label="Tax. Engajamento (Stories)" value="3,50%" />

                  <MetricCard label="Nº de Posts (Feed)" value="46" />
                  <MetricCard label="Nº de Stories" value="56" />
                </>
              )}
              {activeTab === 'julho' && (
                <>
                  <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" value="12.707.906" trend="up" change="+70,5%" compareText="vs Junho" />
                  <MetricCard colSpan={true} label="Interações Totais" value="321.136" trend="up" change="+64,3%" compareText="vs Junho" />
                  
                  <MetricCard label="Interações (Feed)" value="87.912" />
                  <MetricCard label="Interações (Stories)" value="233.224" />
                  
                  <MetricCard label="Tax. Engajamento (Feed)" value="1,52%" />
                  <MetricCard label="Tax. Engajamento (Stories)" value="3,36%" />

                  <MetricCard label="Nº de Posts (Feed)" value="89" />
                  <MetricCard label="Nº de Stories" value="104" />
                </>
              )}
              {activeTab === 'agosto' && (
                <>
                  <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" value="6.667.608" trend="down" change="-47,5%" compareText="vs Julho" />
                  <MetricCard colSpan={true} label="Interações Totais" value="266.400" trend="down" change="-17,0%" compareText="vs Julho" />
                  
                  <MetricCard label="Interações (Feed)" value="112.406" />
                  <MetricCard label="Interações (Stories)" value="153.994" />
                  
                  <MetricCard label="Tax. Engajamento (Feed)" value="3,26%" />
                  <MetricCard label="Tax. Engajamento (Stories)" value="3,79%" />

                  <MetricCard label="Nº de Posts (Feed)" value="49" />
                  <MetricCard label="Nº de Stories" value="49" />
                </>
              )}
            </div>
          </section>
          </div>

          {/* Sessão de Gráficos e Visualizações */}
          <div className="pt-4 border-t border-dashed border-slate-300">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-[#004B8D] text-white rounded-xl"><BarChart3 className="w-6 h-6" /></span>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-[#004B8D] tracking-tight">Visualizações, Alcance e Engajamento por Categoria</h2>
                <p className="text-[#F37021] text-xs font-bold uppercase tracking-wide">Métricas extraídas diretamente das postagens em cada pilar</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
              {/* Card 1: Engajamento por Categoria */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#F37021]" /> Taxa de Engajamento por Categoria (%)
                    </h3>
                    <p className="text-xs text-slate-500">Média ponderada do engajamento sobre o alcance total</p>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-bold uppercase px-2 py-0.5 rounded">
                    {monthLabel}
                  </span>
                </div>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CATEGORY_DATA[activeTab]} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="name" stroke="#64748B" fontSize={11} fontWeight={600} tickLine={false} />
                      <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => `${val.toString().replace('.', ',')}%`} tickLine={false} />
                      <Tooltip content={<CustomChartTooltip isPercentage={true} />} />
                      <Bar dataKey="taxa" name="Taxa de Engajamento" fill="#004B8D" radius={[4, 4, 0, 0]} maxBarSize={35} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Card 2: Comparativo Alcance vs Visualizações */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-[#004B8D]" /> Alcance vs. Visualizações (Impressões)
                    </h3>
                    <p className="text-xs text-slate-500">Comparativo volumétrico por pilar de conteúdo</p>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-bold uppercase px-2 py-0.5 rounded">
                    {monthLabel}
                  </span>
                </div>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CATEGORY_DATA[activeTab]} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="name" stroke="#64748B" fontSize={11} fontWeight={600} tickLine={false} />
                      <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => val >= 1000000 ? `${(val / 1000000).toFixed(1).replace('.', ',')}M` : val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val} tickLine={false} />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
                      <Bar dataKey="alcance" name="Alcance" fill="#38BDF8" radius={[4, 4, 0, 0]} maxBarSize={20} />
                      <Bar dataKey="visualizacoes" name="Visualizações" fill="#F37021" radius={[4, 4, 0, 0]} maxBarSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Link Clicks Visualization */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 mb-8 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#004B8D] flex items-center gap-2">
                    <MousePointerClick className="w-5 h-5 text-[#F37021]" /> Cliques nos Links (Instagram Stories)
                  </h3>
                  <p className="text-xs text-slate-500">Histórico de Abril a Agosto e desempenho por categoria de conversão</p>
                </div>
                
                <div className="flex items-center gap-6 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Cliques no Mês</div>
                    <div className="text-xl font-extrabold text-[#004B8D]">
                      {activeTab === 'abril' ? '179.742' : activeTab === 'maio' ? '127.201' : activeTab === 'junho' ? '90.387' : activeTab === 'julho' ? '164.060' : '112.060'}
                    </div>
                  </div>
                  <div className="border-l border-slate-200 h-8"></div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Total 5 Meses</div>
                    <div className="text-xl font-extrabold text-[#F37021]">673.450</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Trend Chart */}
                <div className="lg:col-span-7 flex flex-col">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Evolução Mensal de Cliques (Abril a Agosto)</h4>
                  <div className="h-[230px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={LINK_CLICKS_TREND} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                        <defs>
                          <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#004B8D" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#004B8D" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="name" stroke="#64748B" fontSize={11} fontWeight={600} tickLine={false} />
                        <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => `${val / 1000}k`} tickLine={false} />
                        <Tooltip content={<CustomChartTooltip />} />
                        <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
                        <Area type="monotone" dataKey="Cliques no Link" stroke="#004B8D" strokeWidth={3} fillOpacity={1} fill="url(#colorClicks)" />
                        <Area type="monotone" dataKey="Cliques no Site" stroke="#F37021" strokeWidth={2} fillOpacity={0} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Categorized Clicks */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                      Cliques por Categoria ({monthLabel})
                    </h4>
                    
                    <div className="space-y-2.5">
                      {CATEGORY_DATA[activeTab].map((cat) => {
                        const maxVal = Math.max(...CATEGORY_DATA[activeTab].map(c => c.cliques));
                        const pct = maxVal > 0 ? (cat.cliques / maxVal) * 100 : 0;
                        if (cat.cliques === 0) return null;
                        return (
                          <div key={cat.name} className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-bold text-[#004B8D]">{cat.name}</span>
                              <span className="font-black text-slate-700">{cat.cliques.toLocaleString('pt-BR')} cliques</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                className="bg-[#F37021] h-full rounded-full transition-all duration-500" 
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 bg-orange-50/50 border border-orange-100 p-3.5 rounded-xl text-xs text-slate-700">
                    <strong className="text-[#F37021] font-bold block mb-1">💡 Insight de Conversão:</strong>
                    As categorias de <strong className="text-[#004B8D]">Ofertas</strong> e <strong className="text-[#004B8D]">Facilidades</strong> mantêm a liderança expressiva de tráfego direcional via Stories ao longo de todos os meses, reforçando o hábito do cliente de acessar encartes e benefícios digitais do Assaí.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detalhamento por Rede e Categoria Section */}
          <div className="pt-4 border-t border-dashed border-slate-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-[#F37021] text-white rounded-xl"><SlidersHorizontal className="w-6 h-6" /></span>
                <div>
                  <h2 className="text-xl md:text-2xl font-extrabold text-[#004B8D] tracking-tight">Detalhamento • Tabela por Rede e Categoria</h2>
                  <p className="text-slate-500 text-xs font-semibold">Consulte, filtre e ordene o desempenho consolidado de {monthLabel}</p>
                </div>
              </div>
            </div>
            
            {/* Filtros e Totais */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 mb-6 flex flex-col gap-5">
              {/* Filtros Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest flex items-center gap-1"><Filter className="w-3 h-3"/> Rede Social</label>
                    <select
                      value={selectedNetwork}
                      onChange={(e) => setSelectedNetwork(e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004B8D]/20 focus:border-[#004B8D] transition-all cursor-pointer min-w-[160px]"
                    >
                      <option value="all">Todas as Redes</option>
                      {availableNetworks.map((net) => (
                        <option key={net} value={net}>{net}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest flex items-center gap-1"><ListFilter className="w-3 h-3"/> Categoria</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#004B8D]/20 focus:border-[#004B8D] transition-all cursor-pointer min-w-[160px]"
                    >
                      <option value="all">Todas as Categorias</option>
                      {availableCategories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {(selectedNetwork !== 'all' || selectedCategory !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedNetwork('all');
                      setSelectedCategory('all');
                    }}
                    className="text-xs font-bold text-[#F37021] bg-orange-50 hover:bg-orange-100 px-3.5 py-2 rounded-xl transition-all self-end sm:self-center border border-orange-100 shadow-sm"
                  >
                    Limpar Filtros
                  </button>
                )}
              </div>

              {/* KPI de Filtrados */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Posts Filtrados</div>
                  <div className="text-sm font-black text-slate-800">{totalPosts}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Alcance</div>
                  <div className="text-sm font-black text-[#004B8D]">{totalReach > 0 ? totalReach.toLocaleString('pt-BR') : '-'}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Visualizações</div>
                  <div className="text-sm font-black text-slate-800">{totalViews.toLocaleString('pt-BR')}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Interações</div>
                  <div className="text-sm font-black text-[#F37021]">{totalInteractions.toLocaleString('pt-BR')}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Cliques no Link</div>
                  <div className="text-sm font-black text-slate-800">{totalClicks.toLocaleString('pt-BR')}</div>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Taxa de Eng.</div>
                  <div className="text-sm font-black text-emerald-600">{avgEngagementRate > 0 ? `${avgEngagementRate.toFixed(2).replace('.', ',')}%` : '-'}</div>
                </div>
              </div>
            </div>

            {/* Table container */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden mb-8">
              {sortedTableData.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-widest text-[9px] font-black">
                        <th 
                          onClick={() => handleSort('network')}
                          className="px-5 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none min-w-[140px]"
                        >
                          <div className="flex items-center gap-1 justify-between">
                            Rede Social
                            <span className="text-slate-400 font-normal">{tableSortField === 'network' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('category')}
                          className="px-5 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none min-w-[140px]"
                        >
                          <div className="flex items-center gap-1 justify-between">
                            Categoria
                            <span className="text-slate-400 font-normal">{tableSortField === 'category' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('posts')}
                          className="px-4 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Posts
                            <span className="text-slate-400 font-normal">{tableSortField === 'posts' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('reach')}
                          className="px-4 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Alcance
                            <span className="text-slate-400 font-normal">{tableSortField === 'reach' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('views')}
                          className="px-4 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Visualizações
                            <span className="text-slate-400 font-normal">{tableSortField === 'views' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('interactions')}
                          className="px-4 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Interações
                            <span className="text-slate-400 font-normal">{tableSortField === 'interactions' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('engagementRate')}
                          className="px-4 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right min-w-[100px]"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Engajamento
                            <span className="text-slate-400 font-normal">{tableSortField === 'engagementRate' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                        <th 
                          onClick={() => handleSort('clicks')}
                          className="px-5 py-4 cursor-pointer hover:bg-slate-100/80 hover:text-slate-800 transition-colors select-none text-right"
                        >
                          <div className="flex items-center gap-1 justify-end">
                            Cliques Link
                            <span className="text-slate-400 font-normal">{tableSortField === 'clicks' ? (tableSortAsc ? '▲' : '▼') : '⇅'}</span>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {sortedTableData.map((row, idx) => {
                        const isInsta = row.network.includes('Instagram');
                        return (
                          <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                            <td className="px-5 py-3.5 font-bold text-slate-800">
                              <div className="flex items-center gap-2">
                                {isInsta ? (
                                  <Instagram className="w-4 h-4 text-pink-600" />
                                ) : (
                                  <Facebook className="w-4 h-4 text-blue-600" />
                                )}
                                <span>{row.network}</span>
                              </div>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="inline-flex bg-slate-100 text-slate-700 font-extrabold uppercase text-[10px] px-2.5 py-0.5 rounded-full tracking-wider border border-slate-200/50">
                                {row.category}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-right font-semibold text-slate-700">
                              {row.posts}
                            </td>
                            <td className="px-4 py-3.5 text-right font-bold text-[#004B8D]">
                              {row.reach > 0 ? row.reach.toLocaleString('pt-BR') : <span className="text-slate-300 italic font-medium">N/A</span>}
                            </td>
                            <td className="px-4 py-3.5 text-right font-semibold text-slate-600">
                              {row.views.toLocaleString('pt-BR')}
                            </td>
                            <td className="px-4 py-3.5 text-right font-bold text-slate-800">
                              {row.interactions.toLocaleString('pt-BR')}
                            </td>
                            <td className="px-4 py-3.5 text-right font-black text-emerald-600">
                              {row.reach > 0 ? `${row.engagementRate.toFixed(2).replace('.', ',')}%` : <span className="text-slate-300 italic font-medium">N/A</span>}
                            </td>
                            <td className="px-5 py-3.5 text-right font-bold text-[#F37021]">
                              {row.clicks > 0 ? row.clicks.toLocaleString('pt-BR') : <span className="text-slate-300">-</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center flex flex-col items-center justify-center gap-2 text-slate-500">
                  <AlertCircle className="w-8 h-8 text-slate-300" />
                  <p className="text-sm font-bold">Nenhum dado correspondente aos filtros aplicados para o mês de {monthLabel}.</p>
                  <button
                    onClick={() => {
                      setSelectedNetwork('all');
                      setSelectedCategory('all');
                    }}
                    className="mt-2 text-xs font-bold text-[#004B8D] hover:underline"
                  >
                    Redefinir filtros de busca
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recorte Temático Section */}
          <div className="pt-4 border-t border-dashed border-slate-300">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🏆</span>
              <h2 className="text-xl md:text-2xl font-extrabold text-[#004B8D] tracking-tight">
                {activeTab === 'julho' 
                  ? 'Recorte Temático: Especial Comerciante & Casa do Patrão'
                  : activeTab === 'agosto'
                  ? 'Recorte Temático: Campanha Economizaço & Especial Pet'
                  : 'Recorte Temático: Academia Assaí & Prêmios Corporativos'}
              </h2>
            </div>

            <section className="flex flex-col gap-6">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Destaque 1 */}
                <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-2xl overflow-hidden flex flex-col">
                  <div className="bg-[#004B8D] p-5 text-white">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <div className="bg-white/20 p-1.5 rounded-lg">
                        {activeTab === 'julho' ? <ShoppingBag className="w-4 h-4"/> : activeTab === 'agosto' ? <Flame className="w-4 h-4"/> : <Target className="w-4 h-4"/>}
                      </div> 
                      {activeTab === 'julho' ? 'Especial Comerciante (Julho)' : activeTab === 'agosto' ? 'Campanha Economizaço & Rodrigo Faro' : 'Prêmio Academia Assaí'}
                    </h3>
                    <div className="grid grid-cols-3 gap-2 mt-5">
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Publicações</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '12' : activeTab === 'agosto' ? '18' : '6'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Alcance</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '218.490' : activeTab === 'agosto' ? '1.613.192' : '168.965'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Interações</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '8.432' : activeTab === 'agosto' ? '112.481' : '2.935'}
                          </div>
                        </div>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Detalhamento de Conteúdo</div>
                      <div className="flex flex-col flex-1 gap-1">
                        {activeTab === 'julho' ? (
                          <>
                            <PostDetail network="Insta Feed" date="15/Jul" title="Vem pro Especial Comerciante" reach="7.165" interactions="299" engagement="4,17%" highlight />
                            <PostDetail network="Insta Feed" date="12/Jul" title="Especial Comerciante: É Amanhã" reach="8.776" interactions="195" engagement="2,22%" />
                            <PostDetail network="Insta Feed" date="14/Jul" title="Especial Comerciante Vídeo" reach="7.852" interactions="214" engagement="2,73%" />
                            <PostDetail network="Facebook" date="15/Jul" title="Ofertas Especial Comerciante" reach="11.450" interactions="380" engagement="3,32%" />
                            <PostDetail network="Insta Stories" date="15/Jul" title="Encarte Comerciante Digital" reach="42.500" interactions="1.840" engagement="4,33%" />
                          </>
                        ) : activeTab === 'agosto' ? (
                          <>
                            <PostDetail network="Insta Feed" date="11/Ago" title="FLV - Economizaço (Reels)" reach="39.418" interactions="3.302" engagement="8,38%" highlight />
                            <PostDetail network="Insta Feed" date="07/Ago" title="É Hoje: Acelera pro Economizaço" reach="20.034" interactions="905" engagement="4,52%" />
                            <PostDetail network="Insta Feed" date="06/Ago" title="É Amanhã: Acelera pro Economizaço" reach="15.377" interactions="927" engagement="6,03%" />
                            <PostDetail network="Insta Feed" date="10/Ago" title="Rodrigo Faro | App Assaí" reach="14.105" interactions="418" engagement="2,96%" />
                            <PostDetail network="Insta Stories" date="07/Ago" title="Stories: Economizaço no Ar" reach="65.400" interactions="3.120" engagement="4,77%" />
                          </>
                        ) : (
                          <>
                            <PostDetail network="Insta Feed" date="07/Abr" reach="48.846" interactions="996" engagement="2,04%" highlight title="Prêmio Academia Assaí" />
                            <PostDetail network="Insta Stories" date="18/Abr" reach="48.927" interactions="1.444" engagement="2,95%" />
                            <PostDetail network="Insta Feed" date="18/Abr" reach="15.071" interactions="106" engagement="0,70%" />
                            <PostDetail network="Facebook" date="18/Abr" reach="4.032" interactions="28" engagement="0,69%" />
                            <PostDetail network="Insta Feed" date="28/Abr" reach="23.663" interactions="168" engagement="0,71%" />
                            <PostDetail network="Insta Feed" date="04/Mai" reach="28.426" interactions="193" engagement="0,68%" />
                          </>
                        )}
                      </div>
                  </div>
                </div>
                
                {/* Destaque 2 */}
                <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-2xl overflow-hidden flex flex-col">
                  <div className="bg-[#107C41] p-5 text-white">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <div className="bg-white/20 p-1.5 rounded-lg">
                        {activeTab === 'julho' ? <HeartHandshake className="w-4 h-4"/> : activeTab === 'agosto' ? <Sparkles className="w-4 h-4"/> : <Award className="w-4 h-4"/>}
                      </div> 
                      {activeTab === 'julho' ? 'Casa do Patrão & Patrocínios' : activeTab === 'agosto' ? 'Especial Pet & Marcas Próprias' : 'Outros Reconhecimentos Corporativos'}
                    </h3>
                    <div className="grid grid-cols-3 gap-2 mt-5">
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Publicações</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '8' : activeTab === 'agosto' ? '10' : '5'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Alcance</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '1.202.895' : activeTab === 'agosto' ? '430.308' : '198.189'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Interações</div>
                          <div className="font-bold text-2xl">
                            {activeTab === 'julho' ? '31.942' : activeTab === 'agosto' ? '7.096' : '2.226'}
                          </div>
                        </div>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Detalhamento de Conteúdo</div>
                      <div className="flex flex-col flex-1 gap-1">
                        {activeTab === 'julho' ? (
                          <>
                            <PostDetail network="Insta Feed" date="11/Jul" title="Itaipava - Casa do Patrão" reach="28.500" interactions="602" engagement="2,11%" highlight />
                            <PostDetail network="Insta Feed" date="02/Jul" title="Parceria Gomes da Costa" reach="9.783" interactions="418" engagement="4,27%" />
                            <PostDetail network="Insta Feed" date="14/Jul" title="Embalixo Sustentabilidade" reach="8.586" interactions="163" engagement="1,90%" />
                            <PostDetail network="Insta Feed" date="16/Jul" title="Despedida do Mercado" reach="11.690" interactions="264" engagement="2,26%" />
                            <PostDetail network="Facebook" date="10/Jul" title="Patrocínio Futebol Assaí" reach="14.200" interactions="310" engagement="2,18%" />
                          </>
                        ) : activeTab === 'agosto' ? (
                          <>
                            <PostDetail network="Insta Feed" date="22/Ago" title="Marcas Próprias Pet (Vídeo)" reach="4.635" interactions="323" engagement="6,97%" highlight />
                            <PostDetail network="Insta Feed" date="18/Ago" title="Vem Aproveitar Especial Pet" reach="6.564" interactions="242" engagement="3,69%" />
                            <PostDetail network="Insta Feed" date="17/Ago" title="Início do Especial Pet (Reels)" reach="6.731" interactions="191" engagement="2,84%" />
                            <PostDetail network="Insta Feed" date="19/Ago" title="Divulgação Passaí + Especial Pet" reach="6.074" interactions="148" engagement="2,44%" />
                            <PostDetail network="Facebook" date="18/Ago" title="Ofertas Pet no Facebook" reach="8.920" interactions="285" engagement="3,20%" />
                          </>
                        ) : (
                          <>
                            <PostDetail network="Insta Stories" date="18/Jun" title="Prêmio de Marcas - 1º Lugar" reach="62.050" interactions="511" engagement="0,82%" />
                            <PostDetail network="Insta Feed" date="17/Jun" title="Parceria Prêmios Gomes da Costa" reach="18.932" interactions="110" engagement="0,58%" />
                            <PostDetail network="Insta Stories" date="28/Mai" title="Prêmio Consumidor Moderno" reach="73.854" interactions="809" engagement="1,10%" highlight />
                            <PostDetail network="Insta Feed" date="25/Abr" title="Parceria Prêmios Gomes da Costa" reach="36.899" interactions="656" engagement="1,78%" />
                            <PostDetail network="Facebook" date="24/Abr" title="Parceria Prêmios Gomes da Costa" reach="6.454" interactions="140" engagement="2,17%" />
                          </>
                        )}
                      </div>
                  </div>
                </div>
              </div>

              {/* Executive insight for recorte */}
              <div className="bg-gradient-to-r from-orange-50 to-white p-5 rounded-2xl border border-orange-200 shadow-sm flex flex-col gap-3">
                <h3 className="text-[11px] font-extrabold text-[#F37021] tracking-widest uppercase flex items-center gap-2">
                  <Info className="w-4 h-4" /> Análise Executiva do Período
                </h3>
                <p className="text-[13px] leading-relaxed text-slate-700 font-medium">
                  {activeTab === 'julho'
                    ? '"Julho foi marcado pelo forte retorno de escala das ativações de Ofertas e do Especial Comerciante, com pico de 164 mil cliques direcionais nos Stories e alcance combinado acima de 12,7 milhões no Instagram. A estratégia de unir promoções fortes a patrocínios como a Casa do Patrão ampliou a capilaridade da marca."'
                    : activeTab === 'agosto'
                    ? '"Agosto consolidou a maior eficiência de engajamento do período (6,97% no pilar de Influenciadores e 1,54% de taxa média no Facebook). As ativações do Economizaço estreladas por Rodrigo Faro e o Especial Pet conectaram a proposta de valor do Assaí com alto índice de compartilhamentos e engajamento qualificado."'
                    : '"O pilar institucional demonstrou grande consistência de entrega ao longo do trimestre. O principal destaque fica para o formato de Stories, que provou ser uma excelente ferramenta de conversão e aproximação com o público tanto no anúncio do Prêmio Academia Assaí em abril quanto na celebração do Prêmio Consumidor Moderno em maio e na divulgação do Prêmio de Marcas em junho."'}
                </p>
              </div>
            </section>
          </div>
        </main>

        {/* Insights Section */}
        <footer className="bg-[#004B8D] p-5 rounded-[16px] border border-[#003B70] shadow-lg flex flex-col lg:flex-row gap-6 items-center shrink-0 mb-2">
          <div className="bg-[#003B70] p-4 rounded-xl hidden lg:block shadow-inner">
            <Activity className="w-8 h-8 text-[#F37021]" />
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {activeTab === 'abril' && (
              <>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Abril registrou um volume estável com 41 publicações e engajamento médio de <strong className="text-white">1,30%</strong>, pavimentando o caminho com interações robustas.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    <strong className="text-white">Abril</strong> permanece como o grande benchmark estratégico de engajamento e tração da marca por conta do impacto massivo gerado pelas ativações de macro-influenciadores.
                  </p>
                </div>
              </>
            )}
            {activeTab === 'maio' && (
              <>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Maio registrou uma virada de chave expressiva, dobrando o Alcance (<strong className="text-white bg-blue-800/80 px-1.5 py-0.5 rounded shadow-sm">+111%</strong>) puxado pelo forte desempenho de posts com a temática de varejo e ofertas ("Dia Imbatível").
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Maio consolidou mais de <strong className="text-white">10.2M de alcance combinado</strong>, com destaque para a resiliência das interações em Stories mantendo uma taxa de <strong className="text-white">4,51%</strong>.
                  </p>
                </div>
              </>
            )}
            {activeTab === 'junho' && (
              <>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Junho registrou a <strong className="text-white">maior taxa de engajamento média</strong> do trimestre com expressivos <strong className="text-white">2,15%</strong>. Mesmo com menor alcance, a assertividade de conteúdo gerou interações altamente eficientes.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Os <strong className="text-white">Stories em Junho</strong> foram o grande vetor de engajamento, registrando mais de <strong className="text-white">136 mil interações</strong> com uma taxa média de <strong className="text-white">3,50%</strong>.
                  </p>
                </div>
              </>
            )}
            {activeTab === 'julho' && (
              <>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Julho teve forte recuperação de volume com 61 publicações, alcançando <strong className="text-white">463.885 pessoas (+84,5%)</strong> e mantendo taxa de engajamento consistente de <strong className="text-white">2,14%</strong> com quase 10 mil interações.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Julho alcançou expressivos <strong className="text-white">12,7 milhões combinados (+70,5%)</strong>, com mais de <strong className="text-white">233 mil interações</strong> e <strong className="text-white">164 mil cliques</strong> nos links concentrados nos 104 Stories veiculados.
                  </p>
                </div>
              </>
            )}
            {activeTab === 'agosto' && (
              <>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Agosto atingiu a taxa de engajamento do período no Facebook (<strong className="text-white">1,54%</strong>), impulsionada pelo alto volume de curtidas (9.713) nas ações promocionais do Economizaço e Especial Pet.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
                  <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                    Agosto destacou-se pela alta eficiência de engajamento no Feed (<strong className="text-white">3,26%</strong>) e nos Stories (<strong className="text-white">3,79%</strong>), com <strong className="text-white">112 mil cliques nos links</strong> e alto retorno das ativações com Rodrigo Faro.
                  </p>
                </div>
              </>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
