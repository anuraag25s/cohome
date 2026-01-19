
import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart2, 
  Plus, 
  Settings, 
  Calendar,
  Users,
  User,
  Heart
} from 'lucide-react';
import { 
  Responsibility, 
  Category, 
  Member, 
  CompletionLog, 
  Frequency,
  ResponsibilityType
} from './types';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_MEMBERS,
  INITIAL_RESPONSIBILITIES
} from './constants';
import Dashboard from './components/Dashboard';
import ResponsibilityList from './components/ResponsibilityList';
import SetupManager from './components/SetupManager';
import AddResponsibilityModal from './components/AddResponsibilityModal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visibility' | 'insights' | 'setup'>('visibility');
  const [viewMode, setViewMode] = useState<'household' | 'personal'>('household');
  const [currentMemberId, setCurrentMemberId] = useState<string>(INITIAL_MEMBERS[0].id);
  const [showAddModal, setShowAddModal] = useState(false);

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('cohome_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('cohome_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [responsibilities, setResponsibilities] = useState<Responsibility[]>(() => {
    const saved = localStorage.getItem('cohome_responsibilities');
    return saved ? JSON.parse(saved) : INITIAL_RESPONSIBILITIES;
  });

  const [logs, setLogs] = useState<CompletionLog[]>(() => {
    const saved = localStorage.getItem('cohome_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cohome_members', JSON.stringify(members));
    localStorage.setItem('cohome_categories', JSON.stringify(categories));
    localStorage.setItem('cohome_responsibilities', JSON.stringify(responsibilities));
    localStorage.setItem('cohome_logs', JSON.stringify(logs));
  }, [members, categories, responsibilities, logs]);

  const addResponsibility = (newResp: Omit<Responsibility, 'id'>) => {
    const resp: Responsibility = { ...newResp, id: crypto.randomUUID() };
    setResponsibilities(prev => [...prev, resp]);
    setShowAddModal(false);
  };

  const removeResponsibility = (id: string) => {
    setResponsibilities(prev => prev.filter(r => r.id !== id));
  };

  const logCompletion = (responsibilityId: string, memberId: string) => {
    const newLog: CompletionLog = {
      id: crypto.randomUUID(),
      responsibilityId,
      completedByMemberId: memberId,
      timestamp: Date.now(),
    };
    setLogs(prev => [...prev, newLog]);
  };

  const currentMember = useMemo(() => members.find(m => m.id === currentMemberId) || members[0], [members, currentMemberId]);

  const bgColor = viewMode === 'household' ? 'bg-[#fcfdfd]' : 'bg-[#fcfcff]';
  const accentColor = viewMode === 'household' ? 'text-emerald-600' : 'text-blue-600';

  return (
    <div className={`min-h-screen ${bgColor} flex flex-col max-w-lg mx-auto border-x border-slate-100 shadow-[0_0_50px_rgba(0,0,0,0.02)] transition-colors duration-500 overflow-x-hidden`}>
      {/* Header Section */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 px-8 pt-8 pb-4">
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              Co-Home
            </h1>
            <p className="text-sm font-medium text-slate-400">
              {viewMode === 'household' ? 'Viewing shared household' : `Personal perspective: ${currentMember.name}`}
            </p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className={`${viewMode === 'household' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'} text-white p-3 rounded-2xl transition-all shadow-lg hover:scale-105 active:scale-95`}
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Perspective Switcher UI */}
        <div className="flex bg-slate-100/50 p-1.5 rounded-2xl gap-2 border border-slate-200/50">
          <button 
            onClick={() => setViewMode('household')}
            className={`flex-1 py-2.5 px-4 text-xs font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${viewMode === 'household' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Users size={14} />
            Shared
          </button>
          <div className="flex gap-1.5 p-0.5">
            {members.map(m => (
              <button 
                key={m.id}
                onClick={() => {
                  setViewMode('personal');
                  setCurrentMemberId(m.id);
                }}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden group ${viewMode === 'personal' && currentMemberId === m.id ? 'bg-white shadow-sm ring-2 ring-blue-500/10' : 'opacity-60 hover:opacity-100'}`}
              >
                <img src={m.avatar} alt={m.name} className={`w-full h-full object-cover rounded-xl transition-transform duration-300 ${viewMode === 'personal' && currentMemberId === m.id ? 'scale-110' : 'grayscale group-hover:grayscale-0'}`} />
                {viewMode === 'personal' && currentMemberId === m.id && (
                  <div className="absolute inset-0 border-2 border-blue-500/20 rounded-xl pointer-events-none" />
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-24">
        {activeTab === 'visibility' && (
          <ResponsibilityList 
            responsibilities={responsibilities} 
            categories={categories} 
            members={members}
            logs={logs}
            onComplete={logCompletion}
            viewMode={viewMode}
            currentMemberId={currentMemberId}
          />
        )}
        {activeTab === 'insights' && (
          <Dashboard 
            responsibilities={responsibilities}
            categories={categories}
            members={members}
            logs={logs}
            viewMode={viewMode}
            currentMemberId={currentMemberId}
          />
        )}
        {activeTab === 'setup' && (
          <SetupManager 
            members={members} 
            categories={categories}
            responsibilities={responsibilities}
            onUpdateMembers={setMembers}
            onUpdateCategories={setCategories}
            onDeleteResponsibility={removeResponsibility}
          />
        )}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/90 backdrop-blur-lg border-t border-slate-100 px-8 py-4 flex justify-between items-center z-40">
        <NavButton 
          active={activeTab === 'visibility'} 
          onClick={() => setActiveTab('visibility')}
          icon={<Calendar size={22} />}
          label="Today"
        />
        <NavButton 
          active={activeTab === 'insights'} 
          onClick={() => setActiveTab('insights')}
          icon={<BarChart2 size={22} />}
          label="Reflect"
        />
        <NavButton 
          active={activeTab === 'setup'} 
          onClick={() => setActiveTab('setup')}
          icon={<Settings size={22} />}
          label="Space"
        />
      </nav>

      {showAddModal && (
        <AddResponsibilityModal 
          categories={categories}
          members={members}
          onClose={() => setShowAddModal(false)}
          onSubmit={addResponsibility}
          defaultType={viewMode === 'personal' ? 'Personal' : 'Shared'}
          defaultMemberId={viewMode === 'personal' ? currentMemberId : undefined}
        />
      )}
    </div>
  );
};

const NavButton: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${active ? 'text-slate-900 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <div className={`p-1 rounded-lg transition-colors ${active ? 'bg-slate-50' : ''}`}>
      {icon}
    </div>
    <span className={`text-[11px] font-semibold transition-opacity ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
  </button>
);

export default App;
