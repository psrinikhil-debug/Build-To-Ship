const { z } = require('zod');

const createProjectSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(100, 'Title too long'),
  description: z.string().max(500, 'Description max 500 characters').optional().default(''),
});

const askAiSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  query: z.string().min(2, 'Query must be at least 2 characters'),
});

module.exports = {
  createProjectSchema,
  askAiSchema,
};
