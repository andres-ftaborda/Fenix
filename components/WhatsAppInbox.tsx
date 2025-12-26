
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Conversation, Lead, User, Message, LeadStatus } from '../types';

interface WhatsAppInboxProps {
  conversations: Conversation[];
  leads: Lead[];
  onSendMessage: (id: string, content: string) => void;
  onUpdateStatus: (leadId: string, status: LeadStatus) => void;
  currentUser: User;
}

const WhatsAppInbox: React.FC<WhatsAppInboxProps> = ({ conversations, leads, onSendMessage, onUpdateStatus, currentUser }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('all');
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const selectedConv = conversations.find(c => c.id === selectedId);
  const selectedLead = selectedConv ? leads.find(l => l.id === selectedConv.lead_id) : null;

  // Filtrado de conversaciones basado en el estado del lead vinculado
  const filteredConversations = useMemo(() => {
    return conversations.filter(conv => {
      const lead = leads.find(l => l.id === conv.lead_id);
      if (!lead) return false;
      return statusFilter === 'all' || lead.current_status === statusFilter;
    });
  }, [conversations, leads, statusFilter]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConv?.messages]);

  const handleSend = () => {
    if (!input.trim() || !selectedId) return;
    onSendMessage(selectedId, input);
    setInput('');
  };

  const getStatusBadgeClass = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.PRODUCCION: return 'bg-green-500';
      case LeadStatus.BOCETO_EN_PROCESO: return 'bg-blue-500';
      case LeadStatus.REPETICIONES: return 'bg-purple-500';
      case LeadStatus.BOCETO_ATRASADO: return 'bg-red-500';
      case LeadStatus.PENDIENTE_DE_PAGO: return 'bg-orange-500';
      default: return 'bg-slate-400';
    }
  };

  const getStatusSelectClass = (status: LeadStatus) => {
    switch (status) {
      case LeadStatus.PRODUCCION: return 'bg-green-50 border-green-200 text-green-700';
      case LeadStatus.BOCETO_EN_PROCESO: return 'bg-blue-50 border-blue-200 text-blue-700';
      case LeadStatus.REPETICIONES: return 'bg-purple-50 border-purple-200 text-purple-700';
      case LeadStatus.BOCETO_ATRASADO: return 'bg-red-50 border-red-200 text-red-700';
      case LeadStatus.PENDIENTE_DE_PAGO: return 'bg-orange-50 border-orange-200 text-orange-700';
      default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="flex h-full overflow-hidden bg-white relative">
      {/* List Area */}
      <div className={`
        ${selectedId ? 'hidden lg:flex' : 'flex'}
        w-full lg:w-1/3 border-r border-slate-200 flex-col min-w-0 lg:min-w-[320px] bg-white
      `}>
        <div className="p-4 border-b border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">Chats</h2>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">
              {filteredConversations.length} {filteredConversations.length === 1 ? 'Conversación' : 'Conversaciones'}
            </span>
          </div>
          
          <div className="relative">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full pl-3 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 appearance-none focus:ring-2 focus:ring-orange-500 outline-none transition-all cursor-pointer"
            >
              <option value="all">Filtrar por Estado: Todos</option>
              {Object.values(LeadStatus).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map(conv => {
            const lead = leads.find(l => l.id === conv.lead_id);
            const lastMsg = conv.messages[conv.messages.length - 1];
            return (
              <button
                key={conv.id}
                onClick={() => setSelectedId(conv.id)}
                className={`w-full p-4 flex items-start space-x-3 transition-all text-left group relative ${
                  selectedId === conv.id ? 'bg-orange-50' : 'hover:bg-slate-50 border-b border-slate-100'
                }`}
              >
                {lead && (
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${getStatusBadgeClass(lead.current_status)} opacity-60`} />
                )}

                <div className="relative flex-shrink-0">
                  <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-sm">
                    {lead?.name.charAt(0)}
                  </div>
                  {lead && (
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${getStatusBadgeClass(lead.current_status)}`} />
                  )}
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="text-sm font-bold text-slate-900 truncate pr-2">{lead?.name}</span>
                    <span className="text-[10px] text-slate-400 flex-shrink-0">
                      {new Date(conv.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 truncate flex-1">{lastMsg?.content}</p>
                    {lead?.current_status === LeadStatus.BOCETO_ATRASADO && (
                      <span className="ml-2 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    )}
                  </div>
                  <div className="mt-1">
                    <span className="text-[8px] font-black uppercase tracking-tighter text-slate-400">
                      {lead?.current_status}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
          
          {filteredConversations.length === 0 && (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sin resultados</p>
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`
        ${selectedId ? 'flex' : 'hidden lg:flex'}
        flex-1 flex-col min-w-0 bg-white z-20 absolute inset-0 lg:relative
      `}>
        {selectedConv ? (
          <>
            <div className="h-16 border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 bg-white flex-shrink-0 shadow-sm">
              <div className="flex items-center space-x-3 min-w-0">
                <button onClick={() => setSelectedId(null)} className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-800">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                    {selectedLead?.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${getStatusBadgeClass(selectedLead!.current_status)}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 leading-tight truncate">{selectedLead?.name}</h3>
                  <p className="text-[10px] text-slate-500 font-medium truncate">{selectedLead?.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center ml-2">
                {/* Selector de Estado Directo en el Chat */}
                <div className="relative">
                  <select 
                    value={selectedLead?.current_status}
                    onChange={(e) => onUpdateStatus(selectedLead!.id, e.target.value as LeadStatus)}
                    className={`text-[10px] font-black px-3 py-1.5 pr-8 rounded-full border appearance-none focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500 transition-all uppercase tracking-tight cursor-pointer ${getStatusSelectClass(selectedLead!.current_status)}`}
                  >
                    {Object.values(LeadStatus).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none opacity-60">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 bg-slate-50">
              {selectedConv.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] lg:max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                    msg.direction === 'outbound' 
                      ? 'bg-orange-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                  }`}>
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    <div className={`text-[9px] mt-1.5 flex items-center gap-1 font-medium ${
                      msg.direction === 'outbound' ? 'text-orange-200' : 'text-slate-400'
                    }`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {msg.direction === 'outbound' && (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-slate-200">
              <div className="flex items-center space-x-2 bg-slate-100 rounded-2xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-orange-500 transition-all border border-slate-200">
                <button className="text-slate-400 hover:text-slate-600 p-2 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.414a4 4 0 00-5.656-5.656l-6.415 6.414a6 6 0 108.486 8.486L20.5 13" /></svg>
                </button>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 placeholder-slate-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-orange-600 text-white p-2.5 rounded-xl hover:bg-orange-700 disabled:bg-slate-300 transition-all"
                >
                  <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-slate-50/30">
            <div className="w-24 h-24 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-orange-200">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Selecciona un Chat</h3>
            <p className="text-sm text-slate-500 max-w-xs">Gestiona la conversación y actualiza el estado del lead desde aquí.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppInbox;
