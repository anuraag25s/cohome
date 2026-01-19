
import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { Category, Member, Responsibility, Frequency, ResponsibilityType } from '../types';

interface Props {
  categories: Category[];
  members: Member[];
  onClose: () => void;
  onSubmit: (resp: Omit<Responsibility, 'id'>) => void;
  defaultType?: ResponsibilityType;
  defaultMemberId?: string;
}

const AddResponsibilityModal: React.FC<Props> = ({ categories, members, onClose, onSubmit, defaultType = 'Shared', defaultMemberId }) => {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [frequency, setFrequency] = useState<Frequency>('Weekly');
  const [type, setType] = useState<ResponsibilityType>(defaultType);
  const [assignedIds, setAssignedIds] = useState<string[]>(defaultMemberId ? [defaultMemberId] : members.map(m => m.id));

  const toggleMember = (id: string) => {
    if (type === 'Personal') {
      setAssignedIds([id]);
      return;
    }
    setAssignedIds(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      name,
      categoryId,
      frequency,
      type,
      assignedMemberIds: assignedIds
    });
  };

  const frequencies: Frequency[] = ['Daily', 'Every Other Day', 'Weekly', 'Monthly', 'As Needed'];

  // Soft tint colors for different UI states
  const activeColorClass = type === 'Shared' 
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm shadow-emerald-50/50' 
    : 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm shadow-blue-50/50';

  return (
    <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.15)] overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="px-8 pt-8 pb-4 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">New item</h2>
          <button onClick={onClose} className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
            <LucideIcons.X size={20} />
          </button>
        </div>

        <form onSubmit={handleSumbit} className="px-8 pb-10 space-y-8 max-h-[75vh] overflow-y-auto scrollbar-hide">
          {/* Type Selection - Restored Meaningful Color */}
          <div className="p-1.5 bg-slate-50 rounded-2xl flex gap-1.5 border border-slate-100">
            <button 
              type="button"
              onClick={() => {
                setType('Shared');
                setAssignedIds(members.map(m => m.id));
              }}
              className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-xs font-bold transition-all duration-300 border ${
                type === 'Shared' 
                  ? 'bg-white border-emerald-100 text-emerald-600 shadow-sm' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-500'
              }`}
            >
              <LucideIcons.Users size={15} />
              Shared
            </button>
            <button 
              type="button"
              onClick={() => {
                setType('Personal');
                setAssignedIds(defaultMemberId ? [defaultMemberId] : [members[0].id]);
              }}
              className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-xs font-bold transition-all duration-300 border ${
                type === 'Personal' 
                  ? 'bg-white border-blue-100 text-blue-600 shadow-sm' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-500'
              }`}
            >
              <LucideIcons.User size={15} />
              Personal
            </button>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block ml-1">Task description</label>
            <input 
              autoFocus
              required
              type="text" 
              placeholder={type === 'Shared' ? "e.g. Clean the kitchen" : "e.g. Organize my books"}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-800 font-semibold placeholder:text-slate-300 focus:bg-white focus:ring-4 focus:ring-slate-50 focus:outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Category Selection - Restored Colored Icons and Backgrounds */}
          <div className="space-y-4">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block ml-1">Category</label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map(cat => {
                const Icon = (LucideIcons as any)[cat.icon] || LucideIcons.HelpCircle;
                const isSelected = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    style={{ 
                      backgroundColor: isSelected ? `${cat.color}15` : '#f8fafc',
                      borderColor: isSelected ? cat.color : 'transparent',
                    }}
                    className={`flex items-center gap-3 p-4 rounded-2xl border transition-all duration-300 ${
                      isSelected 
                        ? 'shadow-sm' 
                        : 'hover:bg-slate-100/50'
                    }`}
                  >
                    <Icon 
                      size={18} 
                      style={{ color: isSelected ? cat.color : '#94a3b8' }}
                      className="transition-colors duration-300"
                    />
                    <span 
                      style={{ color: isSelected ? cat.color : '#64748b' }}
                      className="text-[11px] font-bold tracking-tight transition-colors duration-300"
                    >
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frequency - Use Type-Driven Soft Tints */}
          <div className="space-y-4">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block ml-1">Frequency</label>
            <div className="flex flex-wrap gap-2">
              {frequencies.map(f => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase border transition-all duration-300 ${
                    frequency === f 
                      ? activeColorClass 
                      : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Assignment UI - Consistent Soft Tints */}
          <div className="space-y-4">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block ml-1">
              {type === 'Shared' ? 'Team assignment' : 'Owner'}
            </label>
            <div className="flex flex-wrap gap-3">
              {members.map(member => {
                const isSelected = assignedIds.includes(member.id);
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => toggleMember(member.id)}
                    className={`flex items-center gap-3 pl-1.5 pr-4 py-1.5 rounded-2xl border transition-all duration-300 ${
                      isSelected
                        ? activeColorClass
                        : 'bg-slate-50 border-transparent text-slate-300 opacity-60 grayscale'
                    }`}
                  >
                    <img src={member.avatar} className="w-7 h-7 rounded-xl object-cover" alt="" />
                    <span className="text-[11px] font-bold">{member.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button 
            type="submit"
            className={`w-full text-white font-bold py-5 rounded-[1.8rem] shadow-xl transition-all duration-300 active:scale-[0.98] ${
              type === 'Shared' 
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100' 
                : 'bg-blue-600 hover:bg-blue-700 shadow-blue-100'
            }`}
          >
            Add to your home
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddResponsibilityModal;
