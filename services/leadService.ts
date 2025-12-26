
import { Lead, LeadStatus, User, UserRole } from '../types';
import { mockLeads } from '../mockData';

export const leadService = {
  // Simulación de entrada desde Google Sheets via Webhook
  syncLeadsFromSheets: async (existingLeads: Lead[], users: User[]): Promise<Lead[]> => {
    // Lógica de Asignación Automática
    const commercials = users.filter(u => u.role === UserRole.COMERCIAL);
    
    // Algoritmo: Round Robin o Carga Mínima
    const getNextCommercialId = () => {
      const counts = commercials.map(c => ({
        id: c.id,
        count: existingLeads.filter(l => l.assigned_user_id === c.id).length
      }));
      counts.sort((a, b) => a.count - b.count);
      return counts[0].id;
    };

    // Simulamos un nuevo lead entrante
    const newLead: Lead = {
      id: `l${Date.now()}`,
      name: 'Nuevo Lead Entrante',
      phone: '+34600000000',
      source: 'Google Sheets API',
      current_status: LeadStatus.PRODUCCION,
      assigned_user_id: getNextCommercialId(),
      tags: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    return [...existingLeads, newLead];
  },

  updateStatus: (leads: Lead[], leadId: string, status: LeadStatus): Lead[] => {
    return leads.map(l => l.id === leadId ? { ...l, current_status: status, updated_at: new Date().toISOString() } : l);
  },

  updateTags: (leads: Lead[], leadId: string, tag: string, action: 'add' | 'remove'): Lead[] => {
    return leads.map(l => {
      if (l.id !== leadId) return l;
      const tags = action === 'add' 
        ? [...new Set([...l.tags, tag])] 
        : l.tags.filter(t => t !== tag);
      return { ...l, tags };
    });
  }
};
