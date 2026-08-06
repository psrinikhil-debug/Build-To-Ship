const Project = require('../models/Project');
const Document = require('../models/Document');
const Insight = require('../models/Insight');

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.userId }).sort({ createdAt: -1 });
    return res.status(200).json({ projects });
  } catch (error) {
    console.error('[Project Controller] GetProjects Error:', error.message);
    return res.status(500).json({ error: 'Failed to retrieve research projects' });
  }
};

const getProjectById = async (req, res) => {
  try {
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
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    // Cascade delete associated documents & insights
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
