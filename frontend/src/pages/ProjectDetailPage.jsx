import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import DocumentCard from '../components/DocumentCard';
import ChatBox from '../components/ChatBox';
import InsightCard from '../components/InsightCard';
import Modal from '../components/Modal';
import {
  ArrowLeft,
  UploadCloud,
  FileText,
  Sparkles,
  Bookmark,
  MessageSquare,
  Loader2,
  AlertCircle,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import ResearchDocumentRenderer from '../components/ResearchDocumentRenderer';

export default function ProjectDetailPage() {
  const { id: projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'insights'

  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Summary modal state
  const [selectedDocSummary, setSelectedDocSummary] = useState(null);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/projects/${projectId}`);
      setProject(res.data.project);
      setDocuments(res.data.documents || []);
      setInsights(res.data.insights || []);
    } catch (err) {
      console.error('Failed to load project:', err);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  // Handle file selection & upload
  const handleFileUpload = async (file) => {
    if (!file) return;

    setUploadError('');
    setUploading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId);

    try {
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setDocuments((prev) => [res.data.document, ...prev]);
    } catch (err) {
      setUploadError(err.response?.data?.error || 'File upload failed. Ensure file is .pdf or .txt (max 10MB).');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Run Gemini Auto-Summarize per document
  const handleSummarizeDocument = async (documentId) => {
    try {
      const res = await api.post('/ai/summarize', { documentId });
      setDocuments((prev) =>
        prev.map((d) => (d._id === documentId ? { ...d, summary: res.data.summary } : d))
      );
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to summarize document');
    }
  };

  // Delete Document
  const handleDeleteDocument = async (documentId) => {
    if (!window.confirm('Delete this document from research project?')) return;
    try {
      await api.delete(`/upload/${documentId}`);
      setDocuments((prev) => prev.filter((d) => d._id !== documentId));
    } catch (err) {
      alert('Failed to delete document');
    }
  };

  // View Summary Modal handler
  const handleViewSummary = (doc) => {
    setSelectedDocSummary(doc);
    setIsSummaryModalOpen(true);
  };

  // AI Q&A Chat runner
  const handleAskAi = async (pId, query) => {
    const res = await api.post('/ai/ask', { projectId: pId, query });
    return res.data;
  };

  // Save Insight note handler
  const handleSaveInsight = async (insightData) => {
    const res = await api.post('/ai/insights', insightData);
    setInsights((prev) => [res.data.insight, ...prev]);
    return res.data;
  };

  // Delete Insight note handler
  const handleDeleteInsight = async (insightId) => {
    try {
      await api.delete(`/ai/insights/${insightId}`);
      setInsights((prev) => prev.filter((i) => i._id !== insightId));
    } catch (err) {
      alert('Failed to delete insight');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center space-y-3">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            <p className="text-sm text-slate-400 font-medium">Opening project workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      {/* Top Workspace Bar */}
      <div className="border-b border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link
              to="/dashboard"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-extrabold text-white flex items-center gap-2">
                {project?.title}
              </h1>
              <p className="text-xs text-slate-400 truncate max-w-lg">
                {project?.description || 'Research workspace'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-1 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'chat'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Gemini Q&A Workspace</span>
            </button>
            <button
              onClick={() => setActiveTab('insights')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'insights'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Notes ({insights.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Split Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT PANEL: Document Upload & List (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Upload Drop Zone */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <UploadCloud className="w-4 h-4 text-indigo-400" />
              Knowledge Ingestion Zone
            </h3>

            {uploadError && (
              <div className="mb-3 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                dragOver
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-800 hover:border-indigo-500/40 bg-slate-900/40'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                accept=".pdf,.txt"
                onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                className="hidden"
              />

              {uploading ? (
                <div className="flex flex-col items-center space-y-2 py-2">
                  <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                  <p className="text-xs font-semibold text-indigo-300">Parsing document content...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Click or Drag & Drop PDF / TXT paper</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Maximum file size: 10MB</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Uploaded Documents List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                Uploaded Research Papers ({documents.length})
              </h3>
            </div>

            {documents.length === 0 ? (
              <div className="glass-card rounded-xl p-8 text-center border border-slate-800 text-slate-500 text-xs">
                No documents uploaded yet. Upload `.pdf` or `.txt` files above to enable AI summarization and context-grounded Q&A.
              </div>
            ) : (
              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                {documents.map((doc) => (
                  <DocumentCard
                    key={doc._id}
                    document={doc}
                    onSummarize={handleSummarizeDocument}
                    onDelete={handleDeleteDocument}
                    onViewSummary={handleViewSummary}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* RIGHT PANEL: Interactive Q&A Chat or Saved Insights (7 cols) */}
        <div className="lg:col-span-7">
          {activeTab === 'chat' ? (
            <ChatBox
              projectId={projectId}
              documentsCount={documents.length}
              onAsk={handleAskAi}
              onSaveInsight={handleSaveInsight}
            />
          ) : (
            <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4 h-[620px] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-indigo-400" />
                  Saved Project Insights ({insights.length})
                </h3>
              </div>

              {insights.length === 0 ? (
                <div className="py-20 text-center text-slate-500 text-xs">
                  No saved notes yet. Ask questions in the Gemini Q&A Workspace and click "Save Insight" to bookmark key evidence!
                </div>
              ) : (
                <div className="space-y-4">
                  {insights.map((insight) => (
                    <InsightCard key={insight._id} insight={insight} onDelete={handleDeleteInsight} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </main>

      {/* Auto-Summary Detail Modal */}
      <Modal
        isOpen={isSummaryModalOpen}
        onClose={() => setIsSummaryModalOpen(false)}
        title={`Executive AI Summary — ${selectedDocSummary?.originalName}`}
      >
        {selectedDocSummary?.summary ? (
          <div className="space-y-4 text-slate-200">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                Executive Overview
              </h4>
              <div className="text-sm leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <ResearchDocumentRenderer content={selectedDocSummary.summary.executiveSummary} />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                3 Key Statistical & Empirical Takeaways
              </h4>
              <ul className="space-y-2">
                {selectedDocSummary.summary.bullets?.map((bullet, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs bg-slate-900/50 p-2.5 rounded-lg border border-slate-800">
                    <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                Methodology & Dataset Design
              </h4>
              <p className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                {selectedDocSummary.summary.methodology}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-400">No summary content available.</p>
        )}
      </Modal>

    </div>
  );
}
