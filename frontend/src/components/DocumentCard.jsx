import React, { useState } from 'react';
import { FileText, Sparkles, Trash2, Loader2, Eye, CheckCircle2 } from 'lucide-react';

export default function DocumentCard({ document: doc, onSummarize, onDelete, onViewSummary }) {
  const [summarizing, setSummarizing] = useState(false);

  const handleSummarizeClick = async (e) => {
    e.stopPropagation();
    setSummarizing(true);
    try {
      await onSummarize(doc._id);
    } finally {
      setSummarizing(false);
    }
  };

  const hasSummary = doc.summary && doc.summary.bullets && doc.summary.bullets.length > 0;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="glass-card glass-card-hover rounded-xl p-4 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-lg ${doc.fileType === 'pdf' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white truncate max-w-[180px]" title={doc.originalName}>
                {doc.originalName}
              </h4>
              <p className="text-xs text-slate-400 uppercase font-mono mt-0.5">
                {doc.fileType} • {formatBytes(doc.sizeBytes)}
              </p>
            </div>
          </div>
          <button
            onClick={() => onDelete(doc._id)}
            className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            title="Delete Document"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
        {hasSummary ? (
          <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>Summarized</span>
          </div>
        ) : (
          <span className="text-xs text-slate-500">No summary yet</span>
        )}

        {hasSummary ? (
          <button
            onClick={() => onViewSummary(doc)}
            className="flex items-center space-x-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium hover:underline"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Summary</span>
          </button>
        ) : (
          <button
            onClick={handleSummarizeClick}
            disabled={summarizing}
            className="flex items-center space-x-1.5 text-xs font-medium bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2.5 py-1.2 rounded-lg transition-colors disabled:opacity-50"
          >
            {summarizing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Summarize</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
