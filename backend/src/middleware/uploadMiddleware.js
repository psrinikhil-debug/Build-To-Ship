const multer = require('multer');
const path = require('path');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (ext === '.txt' || ext === '.pdf' || mime === 'text/plain' || mime === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only .txt and .pdf files are supported.'), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter,
});

module.exports = upload;
