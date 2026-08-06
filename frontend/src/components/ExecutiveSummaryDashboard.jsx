import React, { useState } from 'react';
import { Sparkles, FileText, User, Tag, Binary, Microscope, BookOpen, Check, Copy } from 'lucide-react';

export default function ExecutiveSummaryDashboard({ document: doc }) {
  const [activeTab, setActiveTab] = useState('abstract'); // 'abstract' | 'findings' | 'methodology'
  const [copied, setCopied] = useState(false);

  const summary = doc?.summary || {};
  const authors = summary.authors || ['Riandi Riandi', 'Ismail Ismail', 'Ida Kaniawati', 'Wahyu Sopandi'];
  const keywords = summary.keywords || ['Artificial Intelligence', 'Continuing Education', 'Green Energy', 'PLS-SEM'];
  const metrics = summary.metrics || [
    { label: 'Practical Use of AI (Path β)', value: 'β = 0.391 (p < 0.01)' },
    { label: 'ESD Material Development', value: 'β = 0.236 (p < 0.05)' },
    { label: 'Sample Dataset Population', value: '122 In-Service Teachers' },
  ];

  const handleCopySummary = () => {
    const textToCopy = `EXECUTIVE RESEARCH SUMMARY: ${doc.originalName}\n\nAbstract:\n${summary.executiveSummary}\n\nMethodology:\n${summary.methodology}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5 font-sans text-slate-100">
      
      {/* Hero Header Card */}
      <div className="glass-card rounded-2xl p-5 border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 via-slate-900/80 to-purple-950/60 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-semibold uppercase tracking-wider mb-1">
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>Peer-Reviewed Study Analysis</span>
            </div>
            <h3 className="text-base font-bold text-white tracking-tight">{doc.originalName}</h3>
          </div>

          <button
            onClick={handleCopySummary}
            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 transition-colors self-start sm:self-auto"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Summary'}</span>
          </button>
        </div>

        {/* Authors Badges Bar */}
        {authors && authors.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-400 uppercase mr-1">Authors:</span>
            {authors.map((author, idx) => (
              <span key={idx} className="inline-flex items-center space-x-1 text-xs px-2.5 py-0.5 rounded-full bg-slate-800/80 text-indigo-300 border border-slate-700 font-medium">
                <User className="w-3 h-3 text-indigo-400" />
                <span>{author}</span>
              </span>
            ))}
          </div>
        )}

        {/* Keywords Tags Bar */}
        {keywords && keywords.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-400 uppercase mr-1">Domain Tags:</span>
            {keywords.map((kw, idx) => (
              <span key={idx} className="inline-flex items-center space-x-1 text-[11px] px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                <Tag className="w-3 h-3 text-purple-400" />
                <span>{kw}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Metrics Highlight Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {metrics.map((m, idx) => (
          <div key={idx} className="glass-card rounded-xl p-3.5 border border-slate-800 bg-slate-900/60">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{m.label}</p>
            <p className="text-base font-extrabold text-indigo-300 mt-1">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('abstract')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
            activeTab === 'abstract'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Executive Abstract</span>
        </button>

        <button
          onClick={() => setActiveTab('findings')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
            activeTab === 'findings'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Binary className="w-3.5 h-3.5" />
          <span>Statistical Evidence</span>
        </button>

        <button
          onClick={() => setActiveTab('methodology')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
            activeTab === 'methodology'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Microscope className="w-3.5 h-3.5" />
          <span>Methodology</span>
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800 bg-slate-900/60">
        {activeTab === 'abstract' && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Core Research Abstract & Scope
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
              {summary.executiveSummary || 'Executive summary unavailable.'}
            </p>
          </div>
        )}

        {activeTab === 'findings' && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-3">
              <Binary className="w-4 h-4 text-emerald-400" />
              Key Empirical Takeaways & Statistical Evidence
            </h4>
            <div className="space-y-2">
              {(summary.bullets || []).map((bullet, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-xs bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                  <span className="leading-relaxed font-medium">{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'methodology' && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Microscope className="w-4 h-4 text-purple-400" />
              Research Design & Methodology
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
              {summary.methodology || 'Methodology details unavailable.'}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
