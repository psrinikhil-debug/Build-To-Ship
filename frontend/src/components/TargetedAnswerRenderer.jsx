import React from 'react';
import { Target, Binary } from 'lucide-react';

export default function TargetedAnswerRenderer({ content }) {
  let data = null;
  let isStructured = false;

  try {
    // Attempt to extract JSON if it was wrapped in markdown ```json blocks
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      data = JSON.parse(jsonMatch[0]);
      isStructured = !!(data && (data.answer || data.evidence));
    }
  } catch (err) {
    isStructured = false;
  }

  if (!isStructured) {
    return <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">{content}</p>;
  }

  return (
    <div className="space-y-3 font-sans mt-2">
      {data.answer && (
        <div className="glass-card rounded-xl p-4 border border-indigo-500/30 bg-gradient-to-r from-indigo-950/50 via-slate-900/80 to-purple-950/40 shadow-md">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-indigo-400" />
            Direct Answer
          </h4>
          <p className="text-sm text-slate-100 leading-relaxed font-medium whitespace-pre-wrap">
            {data.answer}
          </p>
        </div>
      )}

      {data.evidence && Array.isArray(data.evidence) && data.evidence.length > 0 && (
        <div className="glass-card rounded-xl p-4 border border-emerald-500/20 bg-slate-900/60 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-3">
            <Binary className="w-4 h-4 text-emerald-400" />
            Supporting Data & Evidence
          </h4>
          <div className="space-y-2">
            {data.evidence.map((bullet, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                <span className="leading-relaxed">{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
