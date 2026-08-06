const Document = require('../models/Document');
const Project = require('../models/Project');
const Insight = require('../models/Insight');
const geminiService = require('../services/gemini.service');
const { supabase } = require('../config/supabase');

const summarizeDocument = async (req, res) => {
  try {
    const { documentId } = req.body;
    if (!documentId) {
      return res.status(400).json({ error: 'Document ID is required' });
    }

    if (supabase) {
      const { data: doc } = await supabase.from('documents').select('*').eq('id', documentId).maybeSingle();
      if (!doc) return res.status(404).json({ error: 'Document not found' });

      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .eq('id', doc.project_id)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) return res.status(403).json({ error: 'Unauthorized document access' });

      const summaryResult = await geminiService.summarizeText(doc.original_name, doc.content);

      const updatedSummary = {
        executiveSummary: summaryResult.executiveSummary,
        bullets: summaryResult.bullets,
        methodology: summaryResult.methodology,
        generatedAt: new Date().toISOString(),
      };

      await supabase.from('documents').update({ summary: updatedSummary }).eq('id', documentId);

      return res.status(200).json({
        message: 'Summary generated successfully',
        documentId: doc.id,
        summary: updatedSummary,
      });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const project = await Project.findOne({ _id: doc.projectId, userId: req.userId });
    if (!project) {
      return res.status(403).json({ error: 'Unauthorized document access' });
    }

    const summaryResult = await geminiService.summarizeText(doc.originalName, doc.content);

    doc.summary = {
      executiveSummary: summaryResult.executiveSummary,
      bullets: summaryResult.bullets,
      methodology: summaryResult.methodology,
      generatedAt: new Date(),
    };
    await doc.save();

    return res.status(200).json({
      message: 'Summary generated successfully',
      documentId: doc._id,
      summary: doc.summary,
    });
  } catch (error) {
    console.error('[AI Controller] Summarize error:', error.message);
    return res.status(500).json({ error: 'Failed to generate document summary' });
  }
};

const askQuestion = async (req, res) => {
  try {
    const { projectId, query } = req.body;

    if (!projectId || !query) {
      return res.status(400).json({ error: 'Project ID and user query are required' });
    }

    if (supabase) {
      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .eq('id', projectId)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) return res.status(404).json({ error: 'Project not found or unauthorized' });

      const { data: rawDocs } = await supabase.from('documents').select('*').eq('project_id', projectId);
      const documents = (rawDocs || []).map((d) => ({
        _id: d.id,
        originalName: d.original_name,
        content: d.content,
      }));

      if (documents.length === 0) {
        return res.status(400).json({
          error: 'No documents uploaded in this project yet. Please upload at least one PDF or TXT paper before asking questions.',
        });
      }

      const aiResult = await geminiService.answerQuestion(query, documents);

      const { data: insight } = await supabase
        .from('insights')
        .insert([
          {
            project_id: projectId,
            query,
            ai_response: aiResult.aiResponse,
            sources: aiResult.sources,
          },
        ])
        .select()
        .single();

      return res.status(200).json({
        query,
        aiResponse: aiResult.aiResponse,
        sources: aiResult.sources,
        insightId: insight ? insight.id : null,
        createdAt: insight ? insight.created_at : new Date(),
      });
    }

    const project = await Project.findOne({ _id: projectId, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    const documents = await Document.find({ projectId });
    if (documents.length === 0) {
      return res.status(400).json({
        error: 'No documents uploaded in this project yet. Please upload at least one PDF or TXT paper before asking questions.',
      });
    }

    const aiResult = await geminiService.answerQuestion(query, documents);

    const insight = await Insight.create({
      projectId,
      query,
      aiResponse: aiResult.aiResponse,
      sources: aiResult.sources,
    });

    return res.status(200).json({
      query,
      aiResponse: aiResult.aiResponse,
      sources: aiResult.sources,
      insightId: insight._id,
      createdAt: insight.createdAt,
    });
  } catch (error) {
    console.error('[AI Controller] Ask Question error:', error.message);
    return res.status(500).json({ error: 'Failed to process AI Q&A query' });
  }
};

const saveInsight = async (req, res) => {
  try {
    const { projectId, query, aiResponse, sources } = req.body;

    if (supabase) {
      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .eq('id', projectId)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) return res.status(404).json({ error: 'Project not found or unauthorized' });

      const { data: insight, error } = await supabase
        .from('insights')
        .insert([
          {
            project_id: projectId,
            query,
            ai_response: aiResponse,
            sources: sources || [],
          },
        ])
        .select()
        .single();

      if (error) return res.status(500).json({ error: error.message });

      const formattedInsight = {
        _id: insight.id,
        projectId: insight.project_id,
        query: insight.query,
        aiResponse: insight.ai_response,
        sources: insight.sources,
        createdAt: insight.created_at,
      };

      return res.status(201).json({ message: 'Insight saved to notes', insight: formattedInsight });
    }

    const project = await Project.findOne({ _id: projectId, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    const insight = await Insight.create({
      projectId,
      query,
      aiResponse,
      sources: sources || [],
    });

    return res.status(201).json({ message: 'Insight saved to notes', insight });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save insight' });
  }
};

const deleteInsight = async (req, res) => {
  try {
    if (supabase) {
      const { data: insight } = await supabase.from('insights').select('*').eq('id', req.params.id).maybeSingle();
      if (!insight) return res.status(404).json({ error: 'Insight note not found' });

      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .eq('id', insight.project_id)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) return res.status(403).json({ error: 'Unauthorized deletion' });

      await supabase.from('insights').delete().eq('id', req.params.id);
      return res.status(200).json({ message: 'Insight note deleted successfully' });
    }

    const insight = await Insight.findById(req.params.id);
    if (!insight) {
      return res.status(404).json({ error: 'Insight note not found' });
    }

    const project = await Project.findOne({ _id: insight.projectId, userId: req.userId });
    if (!project) {
      return res.status(403).json({ error: 'Unauthorized deletion' });
    }

    await Insight.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Insight note deleted successfully' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete insight' });
  }
};

module.exports = {
  summarizeDocument,
  askQuestion,
  saveInsight,
  deleteInsight,
};
