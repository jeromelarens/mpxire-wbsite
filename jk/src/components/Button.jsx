// Button.jsx
import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  onClick, 
  loading = false,
  disabled = false,
  className = ""
}) {
  const baseClass = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95",
    secondary: "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 active:scale-95",
    outline: "bg-transparent border-2 border-slate-700 text-slate-300 hover:border-blue-500 hover:text-blue-400 active:scale-95",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-slate-800",
    danger: "bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-500/25 active:scale-95"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClass} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}