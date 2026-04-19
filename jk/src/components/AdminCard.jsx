// AdminCard.jsx
import React from 'react';
import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';

export default function AdminCard({ title, value, trend = 'up', trendValue = '+12%', icon: Icon, color = 'blue' }) {
  const colorStyles = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    emerald: 'from-emerald-500 to-emerald-600',
    orange: 'from-orange-500 to-orange-600',
    rose: 'from-rose-500 to-rose-600'
  };

  const isPositive = trend === 'up';
  
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorStyles[color]} shadow-lg`}>
          {Icon && <Icon className="w-6 h-6 text-white" />}
        </div>
        <button className="text-slate-500 hover:text-slate-300 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-white mb-3">{value}</h3>
      
      <div className="flex items-center gap-2">
        <span className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {trendValue}
        </span>
        <span className="text-slate-500 text-sm">vs last month</span>
      </div>
    </div>
  );
}