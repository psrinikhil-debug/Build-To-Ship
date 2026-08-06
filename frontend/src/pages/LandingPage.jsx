import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, FileText, Bot, BookmarkCheck, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex-1 flex flex-col justify-center items-center">
        
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Next-Gen Research Discovery Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight">
          Transform Research Chaos into <br />
          <span className="gradient-text">Structured Knowledge</span> with Gemini AI
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed">
          Stop drowning in dozens of PDF papers. Upload your documents, extract statistical evidence, generate instant summaries, and chat directly with your research context.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            to="/register"
            className="gradient-btn px-8 py-3.5 rounded-xl text-base font-semibold flex items-center space-x-2 shadow-xl shadow-indigo-500/20"
          >
            <span>Start Researching Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="px-8 py-3.5 rounded-xl text-base font-medium bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            Sign In to Workspace
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full">
          
          <div className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Knowledge Ingestion</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Upload PDF papers and raw text documents up to 10MB. Fast text parsing extracts full content for instant AI analysis.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Executive Summaries</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Generate 3-bullet executive takeaways and extract methodology designs automatically using Google Gemini 1.5 Flash.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Context-Grounded Q&A</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ask complex cross-document questions. InsightAI answers strictly from your context, citing supporting documents.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-8 bg-slate-950/90 text-center text-xs text-slate-500">
        <p>© 2026 InsightAI. Built with Node.js, Express, React, Vite & Google Gemini API.</p>
      </footer>
    </div>
  );
}
