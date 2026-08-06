const { z } = require('zod');

const createProjectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(250, 'Title max 250 characters'),
  description: z.string().max(2000, 'Description max 2000 characters').optional().nullable().default(''),
});

const askAiSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  query: z.string().min(1, 'Query is required'),
});

module.exports = {
  createProjectSchema,
  askAiSchema,
};
