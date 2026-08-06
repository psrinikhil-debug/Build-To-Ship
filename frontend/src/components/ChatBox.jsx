import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Bookmark, Loader2, BookOpen, AlertCircle } from 'lucide-react';
import TargetedAnswerRenderer from './TargetedAnswerRenderer';
import ResearchDocumentRenderer from './ResearchDocumentRenderer';

export default function ChatBox({ projectId, documentsCount, onAsk, onSaveInsight }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! Ask me any research question across your uploaded documents. I will answer strictly based on your project files and cite references.',
      sources: [],
    },
  ]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    if (documentsCount === 0) {
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: query },
        {
          sender: 'ai',
          text: '⚠️ Please upload at least one research document (.pdf or .txt) in the left panel before submitting Q&A queries.',
          isError: true,
        },
      ]);
      setQuery('');
      return;
    }

    const userQuery = query.trim();
    setQuery('');
    setMessages((prev) => [...prev, { sender: 'user', text: userQuery }]);
    setLoading(true);

    try {
      const response = await onAsk(projectId, userQuery);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: response.aiResponse,
          sources: response.sources || [],
          insightId: response.insightId,
          saved: false,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `⚠️ Error retrieving AI answer: ${err.response?.data?.error || err.message}`,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (msgIndex, msg) => {
    try {
      await onSaveInsight({
        projectId,
        query: messages[msgIndex - 1]?.text || 'Research Query',
        aiResponse: msg.text,
        sources: msg.sources,
      });

      setMessages((prev) =>
        prev.map((m, idx) => (idx === msgIndex ? { ...m, saved: true } : m))
      );
    } catch (err) {
      console.error('Failed to save insight:', err);
    }
  };

  const isStructuredJSON = (text) => {
    if (!text) return false;
    try {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]);
        return !!(parsed && (parsed.answer || parsed.evidence));
      }
    } catch (e) {
      return false;
    }
    return false;
  };

  return (
    <div className="glass-card rounded-2xl flex flex-col h-[620px] overflow-hidden border border-slate-800">
      
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              Gemini Research Assistant
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Context-Grounded
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Answers generated strictly from {documentsCount} uploaded document(s)
            </p>
          </div>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-600/20'
                  : msg.isError
                  ? 'bg-rose-950/60 border border-rose-800/60 text-rose-200 rounded-bl-none'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-200 rounded-bl-none'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                  {msg.sender === 'user' ? (
                    <>
                      <User className="w-3 h-3 text-indigo-300" /> You
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3 text-indigo-400" /> Gemini AI
                    </>
                  )}
                </span>

                {msg.sender === 'ai' && !msg.isError && index !== 0 && (
                  <button
                    onClick={() => handleSave(index, msg)}
                    disabled={msg.saved}
                    className={`flex items-center space-x-1 text-xs px-2 py-0.5 rounded-md transition-colors ${
                      msg.saved
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'hover:bg-slate-800 text-slate-400 hover:text-indigo-300'
                    }`}
                  >
                    <Bookmark className="w-3 h-3" />
                    <span>{msg.saved ? 'Saved to Notes' : 'Save Insight'}</span>
                  </button>
                )}
              </div>

              {msg.sender === 'ai' && !msg.isError ? (
                isStructuredJSON(msg.text) ? (
                  <TargetedAnswerRenderer content={msg.text} />
                ) : (
                  <ResearchDocumentRenderer content={msg.text} />
                )
              ) : (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              )}

              {/* Document Sources / Citations */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-indigo-400" /> Cited Sources:
                  </span>
                  {msg.sources.map((src, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-indigo-300 border border-slate-700"
                    >
                      {src.filename}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl rounded-bl-none p-4 flex items-center space-x-3 text-slate-400">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
              <span className="text-sm font-medium">Synthesizing insights from documents...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-slate-800 bg-slate-900/40 flex items-center space-x-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            documentsCount > 0
              ? 'Ask a question about your uploaded research papers...'
              : 'Upload a document (.pdf/.txt) to begin research Q&A...'
          }
          className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={!query.trim() || loading}
          className="gradient-btn p-2.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
