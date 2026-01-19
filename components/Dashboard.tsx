
import React, { useMemo, useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend 
} from 'recharts';
import { GoogleGenAI } from "@google/genai";
import { Responsibility, Category, Member, CompletionLog } from '../types';
import { REFLECTION_PROMPT } from '../constants';
import { Sparkles, User, Home, Lightbulb, BarChart2 } from 'lucide-react';

interface Props {
  responsibilities: Responsibility[];
  categories: Category[];
  members: Member[];
  logs: CompletionLog[];
  viewMode: 'household' | 'personal';
  currentMemberId: string;
}

const Dashboard: React.FC<Props> = ({ responsibilities, categories, members, logs, viewMode, currentMemberId }) => {
  const [reflection, setReflection] = useState<string>('');
  const [loadingReflection, setLoadingReflection] = useState(false);

  const sharedMemberDistributionData = useMemo(() => {
    return members.map(m => {
      const assignedCount = responsibilities.filter(r => r.type === 'Shared' && r.assignedMemberIds.includes(m.id)).length;
      return { name: m.name, value: assignedCount };
    }).filter(d => d.value > 0);
  }, [members, responsibilities]);

  const personalMixData = useMemo(() => {
    if (viewMode !== 'personal') return [];
    const myResp = responsibilities.filter(r => r.assignedMemberIds.includes(currentMemberId));
    const sharedCount = myResp.filter(r => r.type === 'Shared').length;
    const personalCount = myResp.filter(r => r.type === 'Personal').length;
    return [
      { name: 'Shared contribution', value: sharedCount, color: '#10b981' },
      { name: 'Personal focus', value: personalCount, color: '#3b82f6' }
    ].filter(d => d.value > 0);
  }, [responsibilities, currentMemberId, viewMode]);

  const categoryActivityData = useMemo(() => {
    return categories.map(c => {
      const logsForCategory = logs.filter(l => {
        const resp = responsibilities.find(r => r.id === l.responsibilityId);
        if (!resp || resp.categoryId !== c.id) return false;
        if (viewMode === 'household') return resp.type === 'Shared';
        return l.completedByMemberId === currentMemberId;
      });
      return { name: c.name, count: logsForCategory.length, color: c.color };
    }).filter(d => d.count > 0);
  }, [categories, logs, responsibilities, viewMode, currentMemberId]);

  useEffect(() => {
    const fetchReflection = async () => {
      if (!process.env.API_KEY || logs.length < 2 || viewMode === 'personal') {
        setReflection('');
        return;
      }
      setLoadingReflection(true);
      try {
        // Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key.
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const summary = `Shared labor split: ${JSON.stringify(sharedMemberDistributionData)}. Active categories: ${JSON.stringify(categoryActivityData)}.`;
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: REFLECTION_PROMPT.replace('${summary}', summary),
        });
        setReflection(response.text || '');
      } catch (err) {
        console.error("Reflection failed", err);
      } finally {
        setLoadingReflection(false);
      }
    };
    fetchReflection();
  }, [logs.length, viewMode, sharedMemberDistributionData, categoryActivityData]);

  const themeColors = ['#10b981', '#3b82f6', '#6366f1', '#0ea5e9', '#8b5cf6'];

  return (
    <div className="px-8 py-6 space-y-10 animate-in fade-in duration-1000">
      {/* Insight Section */}
      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4 mb-5">
          <div className={`p-3 rounded-2xl ${viewMode === 'household' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
            {viewMode === 'household' ? <Home size={20} strokeWidth={2} /> : <User size={20} strokeWidth={2} />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">{viewMode === 'household' ? 'Household balance' : 'Personal rhythm'}</h3>
            <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
              {viewMode === 'household' ? 'Visibility into shared household effort' : 'Viewing your unique contribution mix'}
            </p>
          </div>
        </div>

        {viewMode === 'household' && reflection && (
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100/50 mt-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Sparkles size={32} />
            </div>
            <div className="flex items-center gap-2 mb-2 text-indigo-400">
               <Lightbulb size={14} />
               <span className="text-[10px] font-bold uppercase tracking-widest">Reflection</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed italic font-medium">"{reflection}"</p>
          </div>
        )}
      </section>

      {/* Visual Analytics */}
      <div className="space-y-10">
        <div className="space-y-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
            {viewMode === 'household' ? 'Shared labor split' : 'Responsibility mix'}
          </h4>
          <div className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={viewMode === 'household' ? sharedMemberDistributionData : personalMixData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={6}
                  dataKey="value"
                  stroke="none"
                >
                  {(viewMode === 'household' ? sharedMemberDistributionData : personalMixData).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color || themeColors[index % themeColors.length]} fillOpacity={0.8} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }} 
                  itemStyle={{ fontWeight: 600 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">Distribution</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
             {(viewMode === 'household' ? sharedMemberDistributionData : personalMixData).map((d: any, i) => (
               <div key={i} className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color || themeColors[i % themeColors.length] }} />
                 <span className="text-[11px] font-semibold text-slate-500">{d.name}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">
            Activity focus
          </h4>
          <div className="bg-white p-8 rounded-3xl border border-slate-50 shadow-sm h-72">
            {categoryActivityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryActivityData} layout="vertical" margin={{ left: 0, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 10, fontWeight: 700, fill: '#cbd5e1' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc', radius: 12}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={16}>
                    {categoryActivityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.7} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-200 gap-3">
                {/* Fixed: Added BarChart2 to imports from lucide-react above */}
                <BarChart2 size={32} strokeWidth={1} />
                <span className="text-[11px] italic font-medium">Patterns emerge over time</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-[10px] text-center text-slate-300 font-medium tracking-wide pb-4">
        Clarity fosters a healthier home team
      </p>
    </div>
  );
};

export default Dashboard;
