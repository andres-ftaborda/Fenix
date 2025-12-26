
import React, { useState } from 'react';
import { UserRole, LeadStatus } from './types';
import { mockUsers, mockConversations } from './mockData';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import LeadsView from './components/LeadsView';
import WhatsAppInbox from './components/WhatsAppInbox';
import AdminView from './components/AdminView';
import LoginView from './components/LoginView';
import { useAuth } from './hooks/useAuth';
import { useLeads } from './hooks/useLeads';

const App: React.FC = () => {
  const { user: currentUser, login, logout, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'chat' | 'admin'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // En una arquitectura real, users y conversations vendrían de hooks dedicados
  const [users] = useState(mockUsers);
  const [conversations, setConversations] = useState(mockConversations);

  const { leads, allLeads, updateStatus, addTag, removeTag, triggerSync } = useLeads(currentUser, users);

  const dashboardStats = React.useMemo(() => {
    const stats = {
      total_leads: leads.length,
      leads_by_status: {
        [LeadStatus.PRODUCCION]: 0,
        [LeadStatus.BOCETO_EN_PROCESO]: 0,
        [LeadStatus.REPETICIONES]: 0,
        [LeadStatus.BOCETO_ATRASADO]: 0,
        [LeadStatus.PENDIENTE_DE_PAGO]: 0,
      },
      atrasados_count: 0,
      active_conversations: currentUser 
        ? conversations.filter(c => c.comercial_id === currentUser.id || currentUser.role === UserRole.ADMIN).length 
        : 0,
    };

    leads.forEach(l => {
      stats.leads_by_status[l.current_status]++;
      if (l.current_status === LeadStatus.BOCETO_ATRASADO) stats.atrasados_count++;
    });

    return stats;
  }, [leads, conversations, currentUser]);

  const handleSendMessage = (conversationId: string, content: string) => {
    // Aquí iría el servicio de YCloud
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          messages: [...c.messages, {
            id: `m${Date.now()}`,
            conversation_id: conversationId,
            direction: 'outbound',
            content,
            timestamp: new Date().toISOString(),
            status: 'sent'
          }],
          last_message_at: new Date().toISOString()
        };
      }
      return c;
    }));
  };

  if (authLoading) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Cargando FÉNIX...</div>;
  if (!currentUser) return <LoginView onLogin={login} />;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
        currentUser={currentUser} 
        onLogout={logout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 z-10">
          <div className="flex items-center space-x-3">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
            <h1 className="text-lg lg:text-xl font-bold text-slate-800 capitalize">{activeTab}</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {currentUser.role === UserRole.ADMIN && (
              <button 
                onClick={triggerSync}
                className="hidden md:flex items-center space-x-1 text-[10px] font-bold bg-orange-50 text-orange-600 px-3 py-1.5 rounded-lg border border-orange-100 hover:bg-orange-100 transition-colors"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                <span>SYNC SHEETS</span>
              </button>
            )}
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-orange-500 border-2 border-orange-100 flex items-center justify-center text-white font-black">
              {currentUser.name.charAt(0)}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          {activeTab === 'dashboard' && <DashboardView stats={dashboardStats} leads={leads} />}
          {activeTab === 'leads' && <LeadsView leads={leads} onUpdateStatus={updateStatus} onAddTag={addTag} onRemoveTag={removeTag} />}
          {activeTab === 'chat' && (
            <WhatsAppInbox 
              conversations={conversations.filter(c => currentUser.role === UserRole.ADMIN || c.comercial_id === currentUser.id)} 
              leads={allLeads} 
              onSendMessage={handleSendMessage} 
              onUpdateStatus={updateStatus}
              currentUser={currentUser} 
            />
          )}
          {activeTab === 'admin' && currentUser.role === UserRole.ADMIN && <AdminView users={users} leads={allLeads} />}
        </div>
      </main>
    </div>
  );
};

export default App;
