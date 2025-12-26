
export enum UserRole {
  ADMIN = 'ADMIN',
  COMERCIAL = 'COMERCIAL'
}

export enum LeadStatus {
  PRODUCCION = 'Producción',
  BOCETO_EN_PROCESO = 'Boceto en proceso',
  REPETICIONES = 'Repeticiones',
  BOCETO_ATRASADO = 'Boceto atrasado',
  PENDIENTE_DE_PAGO = 'Pendiente de pago'
}

export interface WhatsAppAccount {
  id: string;
  phone_number_id: string;
  api_key: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  whatsapp_account?: WhatsAppAccount;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: string;
  current_status: LeadStatus;
  assigned_user_id: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface LeadStatusHistory {
  id: string;
  lead_id: string;
  old_status: LeadStatus;
  new_status: LeadStatus;
  changed_by_user_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  direction: 'inbound' | 'outbound';
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Conversation {
  id: string;
  lead_id: string;
  comercial_id: string;
  last_message_at: string;
  messages: Message[];
}

export interface DashboardStats {
  total_leads: number;
  leads_by_status: Record<LeadStatus, number>;
  atrasados_count: number;
  active_conversations: number;
}
