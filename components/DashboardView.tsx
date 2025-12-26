
import React from 'react';
import { DashboardStats, Lead, LeadStatus } from '../types';

interface DashboardViewProps {
  stats: DashboardStats;
  leads: Lead[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ stats, leads }) => {
  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.PRODUCCION: return 'bg-green-100 text-green-700 border-green-200';
      case LeadStatus.BOCETO_EN_PROCESO: return 'bg-blue-100 text-blue-700 border-blue-200';
      case LeadStatus.REPETICIONES: return 'bg-purple-100 text-purple-700 border-purple-200';
      case LeadStatus.BOCETO_ATRASADO: return 'bg-red-100 text-red-700 border-red-200';
      case LeadStatus.PENDIENTE_DE_PAGO: return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium uppercase tracking-tight">Total Leads</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{stats.total_leads}</span>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium uppercase tracking-tight text-red-700">Atrasados</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-red-600">{stats.atrasados_count}</span>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium uppercase tracking-tight">Chats Activos</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{stats.active_conversations}</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium uppercase tracking-tight text-green-700">En Producción</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-green-600">{stats.leads_by_status[LeadStatus.PRODUCCION]}</span>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4 tracking-tight">Distribución</h3>
          <div className="space-y-4">
            {Object.entries(stats.leads_by_status).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-[10px] font-bold border ${getStatusColor(status as LeadStatus)} uppercase`}>
                  {status}
                </span>
                <span className="text-sm font-bold text-slate-700">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4 tracking-tight">Leads Recientes</h3>
          <div className="space-y-3">
            {leads.slice(0, 5).map(lead => (
              <div key={lead.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">{lead.name}</p>
                  <p className="text-[10px] text-slate-500">{lead.source}</p>
                </div>
                <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[9px] font-bold border ${getStatusColor(lead.current_status)} uppercase ml-2`}>
                  {lead.current_status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
