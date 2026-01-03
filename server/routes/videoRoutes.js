
const express = require('express');
const router = express.Router();
const { uploadVideo, getVideos, streamVideo, deleteVideo, addView, addComment } = require('../controllers/videoController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Get all videos (filtered by user)
router.get('/', protect, getVideos);

// Upload video (Editor/Admin only)
router.post('/upload', protect, authorize('admin', 'editor'), upload.single('video'), uploadVideo);

// Stream video (Any authenticated user)
router.get('/:id/stream', streamVideo);

router.post('/:id/view', addView);

// Add Comment (Private)
router.post('/:id/comment', protect, addComment);

// Delete video
router.delete('/:id', protect, deleteVideo);

module.exports = router;
