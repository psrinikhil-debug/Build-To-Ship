import React from 'react';
import { Bookmark, Trash2, Calendar, FileText } from 'lucide-react';

export default function InsightCard({ insight, onDelete }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="glass-card rounded-xl p-4 border border-slate-800 space-y-3 relative group">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2 text-indigo-400">
          <Bookmark className="w-4 h-4 fill-indigo-400/20" />
          <span className="text-xs font-semibold uppercase tracking-wider">Saved Insight Note</span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(insight.createdAt)}
          </span>
          <button
            onClick={() => onDelete(insight._id)}
            className="text-slate-500 hover:text-rose-400 p-1 rounded transition-colors opacity-80 group-hover:opacity-100"
            title="Delete Insight Note"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-indigo-300 mb-1">Query:</p>
        <p className="text-sm font-medium text-white italic">"{insight.query}"</p>
      </div>

      <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
        <p className="text-xs font-semibold text-slate-400 mb-1">AI Synthesis Response:</p>
        <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
          {insight.aiResponse}
        </p>
      </div>

      {insight.sources && insight.sources.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] text-slate-500 font-mono">Sources:</span>
          {insight.sources.map((src, i) => (
            <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {src.filename}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
