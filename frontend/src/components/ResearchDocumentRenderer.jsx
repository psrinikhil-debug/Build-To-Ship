import React, { useState } from 'react';
import { FileText, Sparkles, Binary, BookOpen, Microscope, Copy, Check, Download } from 'lucide-react';

const cleanText = (str) => {
  if (!str) return '';
  return str
    .replace(/(\w+)-\s*\n\s*(\w+)/g, '$1$2')
    .replace(/([^\n])\n([^\n])/g, '$1 $2')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

export default function ResearchDocumentRenderer({ content }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Research_Synthesis_Report.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Function to format sections dynamically into styled cards
  const renderFormattedContent = (rawText) => {
    if (!rawText) return null;

    // Split text into section blocks by Markdown H1/H2/H3 headers
    const rawSections = rawText.split(/(?=\n?###?\s+|\n?#\s+)/);

    return (
      <div className="space-y-4 font-sans text-slate-200">
        
        {/* Action Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-1.5 font-semibold">
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            Structured Academic Research Synthesis Document
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 text-[11px] font-medium text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors"
              title="Copy Markdown Report"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            
            <button
              onClick={handleDownload}
              className="flex items-center space-x-1 text-[11px] font-medium text-indigo-300 hover:text-white bg-indigo-600/20 hover:bg-indigo-600/30 px-2.5 py-1 rounded-lg border border-indigo-500/30 transition-colors"
              title="Export Research Report as .md"
            >
              <Download className="w-3 h-3" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {rawSections.map((sec, idx) => {
          const trimmed = sec.trim();
          if (!trimmed) return null;

          const bodyText = cleanText(trimmed.replace(/^#+.*?\n/, ''));

          // Abstract Section
          if (trimmed.includes('1.') || trimmed.toLowerCase().includes('abstract') || trimmed.toLowerCase().includes('executive')) {
            return (
              <div key={idx} className="glass-card rounded-xl p-4 border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-purple-950/40">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Executive Abstract & Study Scope
                </h4>
                <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {bodyText}
                </div>
              </div>
            );
          }

          // Methodology Section
          if (trimmed.includes('2.') || trimmed.toLowerCase().includes('methodology') || trimmed.toLowerCase().includes('framework')) {
            return (
              <div key={idx} className="glass-card rounded-xl p-4 border border-slate-800 bg-slate-900/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2 mb-2">
                  <Microscope className="w-4 h-4 text-purple-400" />
                  Research Methodology & Analytical Framework
                </h4>
                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {bodyText}
                </div>
              </div>
            );
          }

          // Empirical Evidence Section
          if (trimmed.includes('3.') || trimmed.toLowerCase().includes('data points') || trimmed.toLowerCase().includes('results') || trimmed.toLowerCase().includes('empirical')) {
            const lines = bodyText.split('\n').filter(l => l.trim().length > 0);
            return (
              <div key={idx} className="glass-card rounded-xl p-4 border border-emerald-500/20 bg-slate-900/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-3">
                  <Binary className="w-4 h-4 text-emerald-400" />
                  Quantitative Data Points & Empirical Evidence
                </h4>
                <div className="space-y-2">
                  {lines.map((line, lIdx) => (
                    <div key={lIdx} className="flex items-start space-x-2 text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                      <span className="leading-relaxed">{line.replace(/^[-*]\s*/, '').trim()}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          // Deep Literature Analysis Section
          if (trimmed.includes('4.') || trimmed.toLowerCase().includes('analysis') || trimmed.toLowerCase().includes('synthesis')) {
            return (
              <div key={idx} className="glass-card rounded-xl p-4 border border-slate-800 bg-slate-900/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  Deep Literature Analysis & Technical Insights
                </h4>
                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {bodyText}
                </div>
              </div>
            );
          }

          // General Section / Citations
          return (
            <div key={idx} className="text-xs text-slate-300 leading-relaxed whitespace-pre-line pt-1">
              {cleanText(trimmed)}
            </div>
          );
        })}

      </div>
    );
  };

  return renderFormattedContent(content);
}
