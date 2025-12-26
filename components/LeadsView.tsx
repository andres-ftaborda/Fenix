
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';

interface LeadsViewProps {
  leads: Lead[];
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onAddTag: (id: string, tag: string) => void;
  onRemoveTag: (id: string, tag: string) => void;
}

const LeadsView: React.FC<LeadsViewProps> = ({ leads, onUpdateStatus, onAddTag, onRemoveTag }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         l.phone.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || l.current_status === filterStatus;
    return matchesSearch && matchesStatus;
  });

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </span>
          <input 
            type="text" 
            placeholder="Buscar por nombre o móvil..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none shadow-sm"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">Filtro: Todos</option>
          {Object.values(LeadStatus).map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Origen</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Etiquetas</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="min-w-[150px]">
                      <p className="text-sm font-bold text-slate-900 leading-none mb-1">{lead.name}</p>
                      <p className="text-[11px] text-slate-500 font-medium">{lead.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-tighter">{lead.source}</span>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={lead.current_status}
                      onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                      className={`text-[10px] font-black px-2 py-1 rounded border focus:outline-none focus:ring-1 focus:ring-slate-400 uppercase tracking-tight ${getStatusColor(lead.current_status)}`}
                    >
                      {Object.values(LeadStatus).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {lead.tags.map(tag => (
                        <span 
                          key={tag} 
                          className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1 group/tag"
                        >
                          {tag}
                          <button 
                            onClick={() => onRemoveTag(lead.id, tag)}
                            className="opacity-0 lg:opacity-0 group-hover/tag:opacity-100 hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <button 
                        onClick={() => {
                          const tag = prompt('Nueva etiqueta (ej: muestra_enviada)');
                          if (tag) onAddTag(lead.id, tag);
                        }}
                        className="text-orange-600 hover:text-orange-700 text-[9px] font-black uppercase tracking-tighter"
                      >
                        + tag
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-300 hover:text-orange-600 transition-colors p-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLeads.length === 0 && (
          <div className="p-12 text-center text-slate-500 text-sm">No se encontraron resultados.</div>
        )}
      </div>
    </div>
  );
};

export default LeadsView;
