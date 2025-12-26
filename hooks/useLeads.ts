
import { useState, useMemo } from 'react';
import { Lead, LeadStatus, User, UserRole } from '../types';
import { mockLeads } from '../mockData';
import { leadService } from '../services/leadService';

export const useLeads = (currentUser: User | null, users: User[]) => {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);

  const filteredLeads = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === UserRole.ADMIN) return leads;
    return leads.filter(l => l.assigned_user_id === currentUser.id);
  }, [leads, currentUser]);

  const updateStatus = (id: string, status: LeadStatus) => {
    setLeads(prev => leadService.updateStatus(prev, id, status));
  };

  const addTag = (id: string, tag: string) => {
    setLeads(prev => leadService.updateTags(prev, id, tag, 'add'));
  };

  const removeTag = (id: string, tag: string) => {
    setLeads(prev => leadService.updateTags(prev, id, tag, 'remove'));
  };

  const triggerSync = async () => {
    const updated = await leadService.syncLeadsFromSheets(leads, users);
    setLeads(updated);
  };

  return { leads: filteredLeads, allLeads: leads, updateStatus, addTag, removeTag, triggerSync };
};
