/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, AlertCircle, ArrowDownRight, ArrowUpRight, BarChart3, ChevronRight, Facebook, Heart, Image, Info, Instagram, Link, MessageCircle, Minus, Users, Video } from 'lucide-react';
import React from 'react';

const MetricCard = ({ label, apr, may, change, trend, extra, colSpan = false, darkMode = false }: any) => {
  const bgClasses = darkMode ? 'bg-slate-900 border-none text-white' : 'bg-[#FFFFFF] border border-[#E2E8F0]';
  const labelClasses = darkMode ? 'text-slate-400' : 'text-slate-500';
  const subValueClasses = darkMode ? 'text-slate-500' : 'text-slate-400';

  return (
    <div className={`${bgClasses} rounded-[12px] p-3 h-full flex flex-col justify-between transition-all duration-200 ${colSpan ? 'col-span-2' : ''}`}>
      <div className={`text-[10px] font-bold uppercase mb-2 ${labelClasses}`}>{label}</div>
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <div className="text-[11px] font-medium mb-1 opacity-70">Maio 2026</div>
          <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{may}</div>
        </div>
        <div className="text-right flex flex-col items-end gap-1">
          <div className={`text-[11px] ${subValueClasses}`}>Abr. {apr}</div>
          {trend === 'up' && (
            <div className="inline-flex items-center text-[#059669] bg-[#D1FAE5] px-[6px] py-[1px] rounded-full text-[10px] font-semibold tracking-wide">
              <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />
              {change}
            </div>
          )}
          {trend === 'down' && (
            <div className="inline-flex items-center text-[#DC2626] bg-[#FEE2E2] px-[6px] py-[1px] rounded-full text-[10px] font-semibold tracking-wide">
              <ArrowDownRight className="w-2.5 h-2.5 mr-0.5" />
              {change}
            </div>
          )}
          {trend === 'neutral' && (
            <div className="inline-flex items-center text-slate-600 bg-slate-100 px-[6px] py-[1px] rounded-full text-[10px] font-semibold tracking-wide">
              <Minus className="w-2.5 h-2.5 mr-0.5" />
              {change}
            </div>
          )}
        </div>
      </div>
      {extra && <div className={`mt-2 pt-2 border-t text-[10px] italic ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>{extra}</div>}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans p-4 md:p-6 lg:h-screen lg:overflow-hidden flex flex-col">
      <div className="max-w-[1024px] mx-auto w-full flex flex-col gap-5 h-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-300 pb-4 shrink-0">
          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-slate-900">Relatório de Performance Digital</h1>
            <p className="text-slate-500 font-medium text-sm flex items-center">
              Análise Comparativa: Abril <ChevronRight className="w-4 h-4 mx-1.5 text-slate-400" /> Maio 2026
            </p>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 lg:overflow-y-auto pb-6 pr-1">
        {/* Facebook Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold tracking-[0.05em] uppercase px-2 py-[2px] rounded text-white bg-[#1877F2] flex items-center gap-1.5">
              <Facebook className="w-3 h-3" /> Facebook
            </span>
            <h2 className="text-sm font-semibold text-slate-700">Visão Geral</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard colSpan={true} label="Alcance Total" apr="422.997" may="893.918" trend="up" change="+111.3%" />
            <MetricCard label="Engajamento (Interações)" apr="5.642" may="8.379" trend="up" change="+48.5%" />
            <MetricCard label="Taxa de Engajamento Média" apr="1,30%" may="1,04%" trend="down" change="-0.26pp" />
            <MetricCard label="Comentários" apr="317" may="718" trend="up" change="+126.5%" />
            <MetricCard label="Reações (Curtidas)" apr="4.325" may="7.308" trend="up" change="+69.0%" />
            <MetricCard label="Nº de Vídeos Publicados" apr="24" may="28" trend="up" change="+16.7%" />
            <MetricCard label="Nº de Fotos/Carrosséis" apr="17" may="20" trend="up" change="+17.6%" />
          </div>
        </section>

        {/* Instagram Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold tracking-[0.05em] uppercase px-2 py-[2px] rounded text-white bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center gap-1.5">
              <Instagram className="w-3 h-3" /> Instagram
            </span>
            <h2 className="text-sm font-semibold text-slate-700">Feed + Stories Combined</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard darkMode={true} colSpan={true} label="Alcance Total Combinado" apr="13.18Mi" may="10.29Mi" trend="down" change="-22.0%" extra="Maio: Feed 6.98M | Stories 3.30M" />
            <MetricCard label="Interações Totais" apr="682.258" may="323.997" trend="down" change="-52.5%" />
            
            {/* Feed Interactions */}
            <div className="bg-[#FFFFFF] border text-[10px] border-[#E2E8F0] rounded-[12px] p-3 h-full flex flex-col justify-between">
              <div className="font-bold text-slate-500 uppercase mb-3 text-[10px]">Interações por Formato</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 uppercase tracking-wide">Feed</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">165.712</span> <span className="text-[9px] text-slate-400 italic">vs 451k</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-0.5">
                  <span className="text-slate-400 uppercase tracking-wide">Stories</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">158.285</span> <span className="text-[9px] text-slate-400 italic">vs 230k</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement Rate */}
            <div className="bg-[#FFFFFF] border text-[10px] border-[#E2E8F0] rounded-[12px] p-3 h-full flex flex-col justify-between">
              <div className="font-bold text-slate-500 uppercase mb-3 text-[10px]">Taxa de Engajamento (%)</div>
             <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 uppercase tracking-wide">Feed</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">1,10%</span> <span className="text-[9px] text-red-500">▼</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-0.5">
                  <span className="text-slate-400 uppercase tracking-wide">Stories</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">4,51%</span> <span className="text-[9px] text-red-500">▼</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Volume */}
            <div className="bg-[#FFFFFF] border text-[10px] border-[#E2E8F0] rounded-[12px] p-3 h-full flex flex-col justify-between">
              <div className="font-bold text-slate-500 uppercase mb-3 text-[10px]">Volumetria de Conteúdo</div>
             <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400 uppercase tracking-wide">Posts</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">77</span> <span className="text-[9px] text-slate-400 italic">vs 87</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-0.5">
                  <span className="text-slate-400 uppercase tracking-wide">Stories</span>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-slate-900 font-bold text-xs">53</span> <span className="text-[9px] text-slate-400 italic">vs 36</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        </main>

        {/* Insights Section */}
        <footer className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row gap-6 items-center shrink-0">
          <div className="bg-slate-100 p-3 rounded-lg hidden md:block">
            <Info className="w-6 h-6 text-slate-400" />
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="space-y-1">
              <h3 className="text-[10px] font-bold text-[#1877F2] tracking-wide uppercase flex items-center gap-1"><Facebook className="w-3 h-3" /> Insights Facebook</h3>
              <p className="text-[11px] leading-snug text-slate-600">
                Maio teve salto expressivo de mais de <strong className="text-slate-800">110% no Alcance</strong> devido à campanha "Dia Imbatível". Oscilação leve na taxa média (1,30% para 1,04%).
              </p>
            </div>
            <div className="space-y-1">
               <h3 className="text-[10px] font-bold text-[#ee2a7b] tracking-wide uppercase flex items-center gap-1"><Instagram className="w-3 h-3" /> Insights Instagram</h3>
              <p className="text-[11px] leading-snug text-slate-600">
                Abril foi benchmark liderado por influenciadores (@juniorcaldeirao), gerando <strong>pico de 13.1M de alcance</strong> e forte engajamento (Feed 1.24%, Stories 6.83%).
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
