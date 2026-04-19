// SectionHeader.jsx
import React from 'react';
import { Sparkles } from 'lucide-react';

export default function SectionHeader({ title, subtitle, align = "center", light = false }) {
  const alignClass = align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";
  const maxWidth = align === "center" ? "max-w-3xl" : "max-w-2xl";
  
  return (
    <div className={`${alignClass} ${maxWidth} ${align === 'center' ? 'mx-auto' : ''} space-y-4`}>
      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border ${light ? 'border-orange-500/30 bg-orange-500/10' : 'border-slate-700 bg-slate-900/50'} mb-2`}>
        <Sparkles className="w-4 h-4 text-orange-500" />
        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-orange-400' : 'text-slate-400'}`}>
          Premium Solutions
        </span>
      </div>
      
      <h2 className={`text-4xl md:text-5xl font-black tracking-tight ${light ? 'text-white' : 'text-slate-900'} leading-tight`}>
        {title.split(' ').map((word, idx) => 
          idx === title.split(' ').length - 1 ? 
            <span key={idx} className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">{word} </span> : 
            <span key={idx}>{word} </span>
        )}
      </h2>
      
      <p className={`text-lg ${light ? 'text-slate-400' : 'text-slate-600'} leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
        {subtitle}
      </p>
      
      <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start'} pt-2`}>
        <div className="h-1 w-12 bg-orange-500 rounded-full"></div>
        <div className="h-1 w-3 bg-slate-300 rounded-full"></div>
        <div className="h-1 w-3 bg-slate-300 rounded-full"></div>
      </div>
    </div>
  );
}