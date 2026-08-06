const Project = require('../models/Project');
const Document = require('../models/Document');
const Insight = require('../models/Insight');
const { supabase } = require('../config/supabase');

const getProjects = async (req, res) => {
  try {
    if (supabase) {
      const { data: projects, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', req.userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('[Project Controller Supabase] Get projects error:', error.message);
        return res.status(500).json({ error: error.message });
      }

      // Map snake_case to frontend expected format
      const formatted = (projects || []).map((p) => ({
        _id: p.id,
        userId: p.user_id,
        title: p.title,
        description: p.description,
        createdAt: p.created_at,
        updatedAt: p.updated_at,
      }));

      return res.status(200).json({ projects: formatted });
    }

    const projects = await Project.find({ userId: req.userId }).sort({ createdAt: -1 });
    return res.status(200).json({ projects });
  } catch (error) {
    console.error('[Project Controller] GetProjects Error:', error.message);
    return res.status(500).json({ error: 'Failed to retrieve research projects' });
  }
};

const getProjectById = async (req, res) => {
  try {
    if (supabase) {
      const { data: project, error: pErr } = await supabase
        .from('projects')
        .select('*')
        .eq('id', req.params.id)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) {
        return res.status(404).json({ error: 'Research project not found or access denied.' });
      }

      const { data: docs } = await supabase
        .from('documents')
        .select('id, project_id, filename, original_name, file_type, size_bytes, summary, created_at')
        .eq('project_id', project.id);

      const { data: insights } = await supabase
        .from('insights')
        .select('*')
        .eq('project_id', project.id)
        .order('created_at', { ascending: false });

      const formattedProject = {
        _id: project.id,
        userId: project.user_id,
        title: project.title,
        description: project.description,
        createdAt: project.created_at,
      };

      const formattedDocs = (docs || []).map((d) => ({
        _id: d.id,
        projectId: d.project_id,
        filename: d.filename,
        originalName: d.original_name,
        fileType: d.file_type,
        sizeBytes: d.size_bytes,
        summary: d.summary,
        createdAt: d.created_at,
      }));

      const formattedInsights = (insights || []).map((i) => ({
        _id: i.id,
        projectId: i.project_id,
        query: i.query,
        aiResponse: i.ai_response,
        sources: i.sources,
        createdAt: i.created_at,
      }));

      return res.status(200).json({
        project: formattedProject,
        documents: formattedDocs,
        insights: formattedInsights,
      });
    }

    const project = await Project.findOne({ _id: req.params.id, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Research project not found or access denied.' });
    }

    const documents = await Document.find({ projectId: project._id }).select('-content');
    const insights = await Insight.find({ projectId: project._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      project,
      documents,
      insights,
    });
  } catch (error) {
    console.error('[Project Controller] GetProjectById Error:', error.message);
    return res.status(500).json({ error: 'Failed to retrieve project details' });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (supabase) {
      const { data: project, error } = await supabase
        .from('projects')
        .insert([
          {
            user_id: req.userId,
            title,
            description: description || '',
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('[Project Controller Supabase] Create error:', error.message);
        return res.status(500).json({ error: error.message });
      }

      const formatted = {
        _id: project.id,
        userId: project.user_id,
        title: project.title,
        description: project.description,
        createdAt: project.created_at,
      };

      return res.status(201).json({
        message: 'Research project created successfully',
        project: formatted,
      });
    }

    const project = await Project.create({
      userId: req.userId,
      title,
      description: description || '',
    });

    return res.status(201).json({
      message: 'Research project created successfully',
      project,
    });
  } catch (error) {
    console.error('[Project Controller] CreateProject Error:', error.message);
    return res.status(500).json({ error: 'Failed to create research project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    if (supabase) {
      const { data: project, error: getErr } = await supabase
        .from('projects')
        .select('*')
        .eq('id', req.params.id)
        .eq('user_id', req.userId)
        .maybeSingle();

      if (!project) {
        return res.status(404).json({ error: 'Project not found or unauthorized' });
      }

      await supabase.from('projects').delete().eq('id', req.params.id);

      return res.status(200).json({ message: 'Research project and associated files deleted successfully' });
    }

    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    await Document.deleteMany({ projectId: req.params.id });
    await Insight.deleteMany({ projectId: req.params.id });

    return res.status(200).json({ message: 'Research project and associated files deleted successfully' });
  } catch (error) {
    console.error('[Project Controller] DeleteProject Error:', error.message);
    return res.status(500).json({ error: 'Failed to delete research project' });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  deleteProject,
};
