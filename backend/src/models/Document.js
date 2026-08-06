const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
      index: true,
    },
    filename: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'txt'],
      required: true,
    },
    sizeBytes: {
      type: Number,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    summary: {
      executiveSummary: { type: String, default: '' },
      bullets: [{ type: String }],
      methodology: { type: String, default: '' },
      generatedAt: { type: Date },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Document', documentSchema);
