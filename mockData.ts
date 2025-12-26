
import { User, UserRole, Lead, LeadStatus, Conversation, Message } from './types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Admin Fénix',
    email: 'admin@fenix.com',
    role: UserRole.ADMIN,
  },
  {
    id: 'u2',
    name: 'Carlos Comercial',
    email: 'carlos@fenix.com',
    role: UserRole.COMERCIAL,
    whatsapp_account: {
      id: 'wa1',
      phone_number_id: '1029384756',
      api_key: 'yc_live_carlos_secret_key'
    }
  },
  {
    id: 'u3',
    name: 'Ana Comercial',
    email: 'ana@fenix.com',
    role: UserRole.COMERCIAL,
    whatsapp_account: {
      id: 'wa2',
      phone_number_id: '5647382910',
      api_key: 'yc_live_ana_secret_key'
    }
  }
];

export const mockLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Juan Pérez',
    phone: '+525512345678',
    email: 'juan@gmail.com',
    source: 'Google Sheets',
    current_status: LeadStatus.PRODUCCION,
    assigned_user_id: 'u2',
    tags: ['muestra_enviada'],
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'l2',
    name: 'María García',
    phone: '+525598765432',
    email: 'maria@outlook.com',
    source: 'Google Sheets',
    current_status: LeadStatus.BOCETO_ATRASADO,
    assigned_user_id: 'u2',
    tags: ['muestra_revision'],
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'l3',
    name: 'Tech Solutions SA',
    phone: '+525500001111',
    email: 'ventas@tech.com',
    source: 'Google Sheets',
    current_status: LeadStatus.PENDIENTE_DE_PAGO,
    assigned_user_id: 'u3',
    tags: [],
    created_at: new Date(Date.now() - 3600000).toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    lead_id: 'l1',
    comercial_id: 'u2',
    last_message_at: new Date().toISOString(),
    messages: [
      { id: 'm1', conversation_id: 'c1', direction: 'outbound', content: 'Hola Juan, gracias por tu interés en Fénix. ¿Cómo podemos ayudarte hoy?', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'read' },
      { id: 'm2', conversation_id: 'c1', direction: 'inbound', content: 'Hola, me gustaría saber sobre los tiempos de producción.', timestamp: new Date(Date.now() - 1800000).toISOString(), status: 'read' }
    ]
  },
  {
    id: 'c2',
    lead_id: 'l2',
    comercial_id: 'u2',
    last_message_at: new Date().toISOString(),
    messages: [
      { id: 'm3', conversation_id: 'c2', direction: 'outbound', content: 'Hola María, estamos revisando el boceto atrasado.', timestamp: new Date(Date.now() - 7200000).toISOString(), status: 'delivered' }
    ]
  }
];
