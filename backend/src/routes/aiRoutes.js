const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/summarize', aiController.summarizeDocument);
router.post('/ask', aiController.askQuestion);
router.post('/insights', aiController.saveInsight);
router.delete('/insights/:id', aiController.deleteInsight);

module.exports = router;
