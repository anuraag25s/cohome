
import React, { useState, useMemo } from 'react';
import * as LucideIcons from 'lucide-react';
import { Responsibility, Category, Member, CompletionLog } from '../types';

interface Props {
  responsibilities: Responsibility[];
  categories: Category[];
  members: Member[];
  logs: CompletionLog[];
  onComplete: (respId: string, memberId: string) => void;
  viewMode: 'household' | 'personal';
  currentMemberId: string;
}

const IconRenderer = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (LucideIcons as any)[name] || LucideIcons.HelpCircle;
  return <Icon className={className} />;
};

const ResponsibilityList: React.FC<Props> = ({ 
  responsibilities, categories, members, logs, onComplete, viewMode, currentMemberId 
}) => {
  const [actingMemberId, setActingMemberId] = useState<string>(currentMemberId || members[0]?.id || '');

  const filteredResponsibilities = useMemo(() => {
    if (viewMode === 'household') {
      return responsibilities.filter(r => r.type === 'Shared');
    } else {
      return responsibilities.filter(r => 
        (r.type === 'Shared' && r.assignedMemberIds.includes(currentMemberId)) ||
        (r.type === 'Personal' && r.assignedMemberIds.includes(currentMemberId))
      );
    }
  }, [responsibilities, viewMode, currentMemberId]);

  if (filteredResponsibilities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-6 text-slate-200">
          <LucideIcons.Leaf size={32} strokeWidth={1.5} />
        </div>
        <p className="text-slate-500 font-medium">Everything is in its place</p>
        <p className="text-xs text-slate-300 mt-2 max-w-[240px] leading-relaxed">
          {viewMode === 'household' ? 'Shared work is quiet for now.' : 'You have no personal items to look after.'}
        </p>
      </div>
    );
  }

  return (
    <div className="px-8 py-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
      <div className="mb-10">
        <p className="text-xs font-semibold text-slate-400 mb-4 ml-1">Marking work as</p>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {members.map(member => (
            <button
              key={member.id}
              onClick={() => setActingMemberId(member.id)}
              className={`flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-2xl border transition-all duration-300 whitespace-nowrap ${
                actingMemberId === member.id 
                  ? 'bg-white border-slate-200 text-slate-800 shadow-sm ring-1 ring-slate-100' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <img src={member.avatar} alt={member.name} className={`w-7 h-7 rounded-xl transition-all duration-300 ${actingMemberId === member.id ? 'scale-105' : 'grayscale opacity-60'}`} />
              <span className="text-sm font-semibold">{member.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {filteredResponsibilities.map(resp => {
          const category = categories.find(c => c.id === resp.categoryId);
          const lastLog = logs.filter(l => l.responsibilityId === resp.id).sort((a, b) => b.timestamp - a.timestamp)[0];
          const timeSince = lastLog ? getTimeSince(lastLog.timestamp) : 'Awaiting clarity';

          return (
            <div key={resp.id} className="group relative">
              <div className={`bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)] transition-all duration-500 hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 ${resp.type === 'Personal' ? 'border-l-4 border-l-blue-200' : 'border-l-4 border-l-emerald-200'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundColor: `${category?.color}08`, color: category?.color }}
                    >
                      <IconRenderer name={category?.icon || 'Home'} className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <h4 className="font-bold text-slate-800 tracking-tight">{resp.name}</h4>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-lg border uppercase tracking-wider ${resp.type === 'Personal' ? 'bg-blue-50 text-blue-500 border-blue-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                          {resp.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md">
                          <LucideIcons.RefreshCw size={10} />
                          {resp.frequency}
                        </span>
                        <span className="text-[10px] font-medium text-slate-300">
                          {timeSince}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onComplete(resp.id, actingMemberId)}
                    className="mt-1 flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-50 text-slate-300 hover:bg-emerald-50 hover:text-emerald-500 transition-all duration-300 group-active:scale-90"
                  >
                    <LucideIcons.Check size={20} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function getTimeSince(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  let interval = seconds / 86400;
  if (interval > 1) return `Done ${Math.floor(interval)}d ago`;
  interval = seconds / 3600;
  if (interval > 1) return `Done ${Math.floor(interval)}h ago`;
  interval = seconds / 60;
  if (interval > 1) return `Done ${Math.floor(interval)}m ago`;
  return 'Just noted';
}

export default ResponsibilityList;
