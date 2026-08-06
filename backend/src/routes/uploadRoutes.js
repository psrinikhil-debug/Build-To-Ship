const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.use(authMiddleware);

router.post('/', upload.single('file'), uploadController.uploadDocument);
router.get('/:id', uploadController.getDocumentContent);
router.delete('/:id', uploadController.deleteDocument);

module.exports = router;
