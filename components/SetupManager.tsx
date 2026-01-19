
import React, { useState } from 'react';
import { Member, Category, Responsibility } from '../types';
import { UserPlus, Trash2, Heart, Shield } from 'lucide-react';

interface Props {
  members: Member[];
  categories: Category[];
  responsibilities: Responsibility[];
  onUpdateMembers: (members: Member[]) => void;
  onUpdateCategories: (categories: Category[]) => void;
  onDeleteResponsibility: (id: string) => void;
}

const SetupManager: React.FC<Props> = ({ 
  members, categories, responsibilities, 
  onUpdateMembers, onUpdateCategories, onDeleteResponsibility 
}) => {
  const [newMemberName, setNewMemberName] = useState('');

  const addMember = () => {
    if (!newMemberName.trim()) return;
    const newMember: Member = {
      id: crypto.randomUUID(),
      name: newMemberName,
      avatar: `https://picsum.photos/seed/${newMemberName}/200`
    };
    onUpdateMembers([...members, newMember]);
    setNewMemberName('');
  };

  return (
    <div className="px-8 py-8 space-y-12 animate-in fade-in duration-700">
      {/* Household Members */}
      <section className="space-y-6">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Household team</h3>
        <div className="space-y-3">
          {members.map(member => (
            <div key={member.id} className="group flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-slate-50 shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="flex items-center gap-4">
                <img src={member.avatar} className="w-9 h-9 rounded-xl object-cover border border-slate-100" alt="" />
                <span className="text-sm font-bold text-slate-700">{member.name}</span>
              </div>
              {members.length > 1 && (
                <button 
                  onClick={() => onUpdateMembers(members.filter(m => m.id !== member.id))}
                  className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-slate-500 p-2 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <input 
              type="text" 
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              placeholder="Add member name..."
              className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-slate-100 focus:outline-none transition-all"
            />
            <button 
              onClick={addMember}
              className="bg-slate-900 text-white px-4 rounded-2xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 active:scale-95"
            >
              <UserPlus size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Philosophy Footnote */}
      <div className="pt-10 border-t border-slate-50">
        <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-100/30" />
          <Heart size={24} className="mx-auto text-slate-200 mb-4" strokeWidth={1.5} />
          <h4 className="text-sm font-bold text-slate-600 mb-3 tracking-tight">Clarity over control</h4>
          <p className="text-[12px] text-slate-400 leading-relaxed font-medium">
            Co-Home believes that visibility leads to natural balance. We don't use points or rankings because your contribution is about more than just numbers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SetupManager;
