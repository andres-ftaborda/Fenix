
import React from 'react';
import { User, Lead, UserRole } from '../types';

interface AdminViewProps {
  users: User[];
  leads: Lead[];
}

const AdminView: React.FC<AdminViewProps> = ({ users, leads }) => {
  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-slate-800 tracking-tight">Administración Central</h2>
          <p className="text-xs lg:text-sm text-slate-500">Control de infraestructura y equipo comercial de FÉNIX.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 transition-all">
            + Nuevo Comercial
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Estado del Equipo</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-slate-100">
                  <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Comercial</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Carga Leads</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">WhatsApp API</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-[10px]">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800 leading-none mb-1">{user.name}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black">{user.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-slate-700">
                          {leads.filter(l => l.assigned_user_id === user.id).length}
                        </span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-orange-500 rounded-full" 
                            style={{ width: `${Math.min(100, (leads.filter(l => l.assigned_user_id === user.id).length / 20) * 100)}%` }} 
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[10px] font-mono text-slate-400">
                      {user.whatsapp_account?.phone_number_id || 'SIN ASIGNAR'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-orange-600 rounded-3xl p-6 text-white shadow-lg shadow-orange-600/20">
            <h3 className="text-lg font-bold mb-2">Auto-Asignación</h3>
            <p className="text-xs text-orange-100 mb-4 opacity-80">El sistema reparte leads entrantes basándose en la carga de trabajo actual de cada comercial.</p>
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-2xl">
                <span className="text-xs font-bold">Estado del Algoritmo</span>
                <span className="bg-white text-orange-600 px-2 py-0.5 rounded-full text-[9px] font-black uppercase">Activo</span>
              </div>
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-2xl">
                <span className="text-xs font-bold">Regla Actual</span>
                <span className="text-[10px] font-medium italic">Round Robin Balanceado</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Integraciones</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-slate-700">YCloud Webhooks</span>
                </div>
                <button className="text-[10px] font-bold text-orange-600">RECONFIG</button>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs font-bold text-slate-700">Google Sheets API</span>
                </div>
                <button className="text-[10px] font-bold text-orange-600">TEST</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;
