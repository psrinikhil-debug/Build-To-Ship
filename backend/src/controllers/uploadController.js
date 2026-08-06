const Document = require('../models/Document');
const Project = require('../models/Project');
const pdfParse = require('pdf-parse');
const path = require('path');

const uploadDocument = async (req, res) => {
  try {
    const { projectId } = req.body;
    const file = req.file;

    if (!projectId) {
      return res.status(400).json({ error: 'Project ID is required' });
    }

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Verify project belongs to user
    const project = await Project.findOne({ _id: projectId, userId: req.userId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found or unauthorized' });
    }

    const ext = path.extname(file.originalname).toLowerCase();
    let parsedText = '';
    let fileType = 'txt';

    if (ext === '.pdf' || file.mimetype === 'application/pdf') {
      fileType = 'pdf';
      try {
        const pdfData = await pdfParse(file.buffer);
        parsedText = pdfData.text || '';
      } catch (pdfErr) {
        console.error('[Upload Controller] PDF parse error:', pdfErr.message);
        return res.status(400).json({ error: 'Could not extract text from PDF document.' });
      }
    } else {
      parsedText = file.buffer.toString('utf-8');
    }

    if (!parsedText || parsedText.trim().length === 0) {
      return res.status(400).json({ error: 'Uploaded document is empty or could not be text-parsed.' });
    }

    const doc = await Document.create({
      projectId,
      filename: `${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`,
      originalName: file.originalname,
      fileType,
      sizeBytes: file.size,
      content: parsedText,
    });

    return res.status(201).json({
      message: 'Document uploaded and text parsed successfully',
      document: {
        id: doc._id,
        projectId: doc.projectId,
        originalName: doc.originalName,
        fileType: doc.fileType,
        sizeBytes: doc.sizeBytes,
        createdAt: doc.createdAt,
        summary: doc.summary,
      },
    });
  } catch (error) {
    console.error('[Upload Controller] Upload Error:', error.message);
    return res.status(500).json({ error: 'Server error during document upload' });
  }
};

const getDocumentContent = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Verify user owns project containing this document
    const project = await Project.findOne({ _id: doc.projectId, userId: req.userId });
    if (!project) {
      return res.status(403).json({ error: 'Unauthorized access to document' });
    }

    return res.status(200).json({ document: doc });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch document content' });
  }
};

const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const project = await Project.findOne({ _id: doc.projectId, userId: req.userId });
    if (!project) {
      return res.status(403).json({ error: 'Unauthorized deletion' });
    }

    await Document.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Document deleted successfully' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete document' });
  }
};

module.exports = {
  uploadDocument,
  getDocumentContent,
  deleteDocument,
};
