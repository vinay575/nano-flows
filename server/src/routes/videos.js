const express = require('express');
const {
  addVideo,
  updateVideo,
  deleteVideo,
  addResource,
  deleteResource
} = require('../controllers/videoController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, adminMiddleware, addVideo);
router.put('/:id', authMiddleware, adminMiddleware, updateVideo);
router.delete('/:id', authMiddleware, adminMiddleware, deleteVideo);
router.post('/resources', authMiddleware, adminMiddleware, addResource);
router.delete('/resources/:id', authMiddleware, adminMiddleware, deleteResource);

module.exports = router;
