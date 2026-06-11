/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, AlertCircle, ArrowDownRight, ArrowUpRight, Facebook, Info, Instagram, Calendar, FileSpreadsheet, Target, Award } from 'lucide-react';
import React, { useState } from 'react';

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
  const [activeTab, setActiveTab] = useState<'abril' | 'maio'>('abril');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans p-4 md:p-6 lg:h-screen lg:overflow-hidden flex flex-col">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-4 md:gap-6 h-full">
        {/* Header - Assaí Corporate Colors */}
        <header className="flex flex-col border-b border-slate-300 pb-4 md:pb-6 shrink-0 gap-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#004B8D] tracking-tight">Relatório de Performance Digital</h1>
              <p className="text-[#F37021] font-bold text-sm tracking-wide uppercase flex items-center">
                Dashboard Executivo • Consolidado 2026
              </p>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto flex-col md:flex-row">
              <div className="flex bg-slate-200/60 p-1 rounded-xl border border-slate-200 shadow-inner w-full md:w-auto">
                <button 
                  onClick={() => setActiveTab('abril')}
                  className={`flex-1 md:flex-none px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'abril' ? 'bg-[#004B8D] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-4 h-4" /> Abril
                </button>
                <button 
                  onClick={() => setActiveTab('maio')}
                  className={`flex-1 md:flex-none px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'maio' ? 'bg-[#F37021] text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'}`}
                >
                  <Calendar className="w-4 h-4" /> Maio
                </button>
              </div>
              <a 
                href="https://docs.google.com/spreadsheets/d/1e5fTK5G7JCLoE4-LvXDi5sA7bmJ8OFkK6d61FCl5TeI/edit?gid=479594115#gid=479594115"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#107C41] hover:bg-[#0f6b38] text-white text-sm font-bold rounded-xl transition-all shadow-sm w-full md:w-auto"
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
              <h2 className="text-sm font-bold text-[#004B8D] uppercase tracking-wide">Visão Geral • {activeTab === 'abril' ? 'Abril 2026' : 'Maio 2026'}</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {activeTab === 'abril' ? (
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
              ) : (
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
            </div>
          </section>

          {/* Instagram Section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded text-white bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center gap-1.5 shadow-sm">
                <Instagram className="w-4 h-4" /> Instagram
              </span>
              <h2 className="text-sm font-bold text-[#004B8D] uppercase tracking-wide">Feed + Stories • {activeTab === 'abril' ? 'Abril 2026' : 'Maio 2026'}</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {activeTab === 'abril' ? (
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
              ) : (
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
            </div>
          </section>
          </div>

          {/* Recorte Temático Section */}
          <div className="pt-4 border-t border-dashed border-slate-300">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🏆</span>
              <h2 className="text-xl md:text-2xl font-extrabold text-[#004B8D] tracking-tight hover:text-[#1877F2] transition-colors">Recorte Temático: Academia Assaí & Prêmios</h2>
            </div>

            <section className="flex flex-col gap-6">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Pilar 1 Card */}
                <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-2xl overflow-hidden flex flex-col">
                  <div className="bg-[#004B8D] p-5 text-white">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <div className="bg-white/20 p-1.5 rounded-lg"><Target className="w-4 h-4"/></div> 
                      Prêmio Academia Assaí
                    </h3>
                    <div className="grid grid-cols-3 gap-2 mt-5">
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Publicações</div>
                          <div className="font-bold text-2xl">6</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Alcance</div>
                          <div className="font-bold text-2xl">168.965</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Interações</div>
                          <div className="font-bold text-2xl">2.935</div>
                        </div>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Detalhamento por Rede</div>
                      <div className="flex flex-col flex-1 gap-1">
                        <PostDetail network="Insta Feed" date="07/Abr" reach="48.846" interactions="996" engagement="2,04%" highlight title="Prêmio Academia Assaí" />
                        <PostDetail network="Insta Stories" date="18/Abr" reach="48.927" interactions="1.444" engagement="2,95%" />
                        <PostDetail network="Insta Feed" date="18/Abr" reach="15.071" interactions="106" engagement="0,70%" />
                        <PostDetail network="Facebook" date="18/Abr" reach="4.032" interactions="28" engagement="0,69%" />
                        <PostDetail network="Insta Feed" date="28/Abr" reach="23.663" interactions="168" engagement="0,71%" />
                        <PostDetail network="Insta Feed" date="04/Mai" reach="28.426" interactions="193" engagement="0,68%" />
                      </div>
                  </div>
                </div>
                
                {/* Pilar 2 Card */}
                <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-2xl overflow-hidden flex flex-col">
                  <div className="bg-[#107C41] p-5 text-white">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <div className="bg-white/20 p-1.5 rounded-lg"><Award className="w-4 h-4"/></div> 
                      Outros Reconhecimentos Corporativos
                    </h3>
                    <div className="grid grid-cols-3 gap-2 mt-5">
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Publicações</div>
                          <div className="font-bold text-2xl">3</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Alcance</div>
                          <div className="font-bold text-2xl">117.207</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-green-200 uppercase font-bold tracking-widest">Interações</div>
                          <div className="font-bold text-2xl">1.605</div>
                        </div>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">Detalhamento por Rede</div>
                      <div className="flex flex-col flex-1 gap-1">
                        <PostDetail network="Insta Stories" date="28/Mai" title="Prêmio Consumidor Moderno" reach="73.854" interactions="809" engagement="1,10%" highlight />
                        <PostDetail network="Insta Feed" date="25/Abr" title="Parceria Prêmios Gomes da Costa" reach="36.899" interactions="656" engagement="1,78%" />
                        <PostDetail network="Facebook" date="24/Abr" title="Parceria Prêmios Gomes da Costa" reach="6.454" interactions="140" engagement="2,17%" />
                      </div>
                  </div>
                </div>
              </div>

              {/* Executive insight for recorte */}
              <div className="bg-gradient-to-r from-orange-50 to-white p-5 rounded-2xl border border-orange-200 shadow-sm flex flex-col gap-3">
                <h3 className="text-[11px] font-extrabold text-[#F37021] tracking-widest uppercase flex items-center gap-2">
                  <Info className="w-4 h-4" /> Análise Executiva do Recorte
                </h3>
                <p className="text-[13px] leading-relaxed text-slate-700 font-medium">
                  "O pilar institucional demonstrou grande consistência de entrega ao longo do bimestre. O principal destaque fica para o formato de Stories, que provou ser uma excelente ferramenta de conversão e aproximação com o público tanto no anúncio do Prêmio Academia Assaí em abril (2,95% de engajamento) quanto na celebração do Prêmio Consumidor Moderno em maio, que conquistou o topo de alcance da categoria com mais de 73 mil usuários impactados."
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
            <div className="space-y-3">
              <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-[#F37021] px-3 py-1 rounded inline-flex shadow-sm"><Facebook className="w-3.5 h-3.5" /> Resumo Facebook</h3>
              <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                Maio registrou uma virada de chave expressiva, dobrando o Alcance (<strong className="text-white bg-blue-800/80 px-1.5 py-0.5 rounded shadow-sm">+111%</strong>) puxado pelo forte desempenho de posts com a temática de varejo e ofertas ("Dia Imbatível").
              </p>
            </div>
            <div className="space-y-3">
               <h3 className="text-[11px] font-extrabold text-white tracking-widest uppercase flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-3 py-1 rounded inline-flex shadow-sm"><Instagram className="w-3.5 h-3.5" /> Resumo Instagram</h3>
              <p className="text-[13px] leading-relaxed text-blue-100 font-medium">
                <strong className="text-white">Abril</strong> permanece como o grande benchmark estratégico de engajamento e tração da marca por conta do impacto massivo gerado pelas ativações de macro-influenciadores.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

