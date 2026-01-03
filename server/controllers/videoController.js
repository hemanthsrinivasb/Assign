
const Video = require('../models/Video');
const fs = require('fs');
const path = require('path');
const { simulateProcessing } = require('../services/processingService');

// @desc    Upload a video
const uploadVideo = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const video = await Video.create({
            title: req.body.title || req.file.originalname,
            description: req.body.description,
            filename: req.file.filename,
            uploader: req.user._id,
            size: req.file.size,
            organizationId: req.user.organizationId,
        });

        const io = req.app.get('io');
        simulateProcessing(video._id, io);

        res.status(201).json(video);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all videos
const getVideos = async (req, res) => {
    try {
        let query = {};

        if (req.user.role !== 'admin') {
            query = { uploader: req.user._id };
        }

        if (req.query.status) {
            query.status = req.query.status;
        }

        const videos = await Video.find(query).sort({ createdAt: -1 });
        res.json(videos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Stream a video
const streamVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({ message: 'Video not found' });
        }

        const videoPath = path.join(__dirname, '../uploads', video.filename);

        if (!fs.existsSync(videoPath)) {
            return res.status(404).json({ message: 'File not found on server' });
        }

        const stat = fs.statSync(videoPath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
            const chunksize = (end - start) + 1;
            const file = fs.createReadStream(videoPath, { start, end });
            const head = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunksize,
                'Content-Type': 'video/mp4',
            };
            res.writeHead(206, head);
            file.pipe(res);
        } else {
            const head = {
                'Content-Length': fileSize,
                'Content-Type': 'video/mp4',
            };
            res.writeHead(200, head);
            fs.createReadStream(videoPath).pipe(res);
        }
    } catch (error) {
        console.error(error);
        res.status(500).end();
    }
};

const deleteVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ message: 'Not found' });

        if (video.uploader.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const videoPath = path.join(__dirname, '../uploads', video.filename);
        if (fs.existsSync(videoPath)) {
            fs.unlinkSync(videoPath);
        }

        await video.deleteOne();
        res.json({ message: 'Video removed' });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const addView = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ message: 'Not found' });

        video.views = (video.views || 0) + 1;
        await video.save();
        res.status(200).json({ views: video.views });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const addComment = async (req, res) => {
    try {
        const { text, timestamp } = req.body;
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ message: 'Not found' });

        const newComment = {
            text,
            timestamp,
            user: {
                _id: req.user._id,
                username: req.user.username
            }
        };

        video.comments.push(newComment);
        video.comments.sort((a, b) => a.timestamp - b.timestamp);

        await video.save();
        res.status(201).json(video.comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    uploadVideo,
    getVideos,
    streamVideo,
    deleteVideo,
    addView,
    addComment
};
