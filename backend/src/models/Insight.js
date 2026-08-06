const mongoose = require('mongoose');

const insightSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
      index: true,
    },
    query: {
      type: String,
      required: true,
      trim: true,
    },
    aiResponse: {
      type: String,
      required: true,
    },
    sources: [
      {
        documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
        filename: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Insight', insightSchema);
