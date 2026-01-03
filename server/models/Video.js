
const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    filename: {
        type: String, // Stored filename on disk
        required: true,
    },
    uploader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    status: {
        type: String,
        enum: ['processing', 'safe', 'flagged'],
        default: 'processing',
    },
    sensitivityDetails: {
        type: String, // Reason for flag
        default: '',
    },
    size: {
        type: Number,
    },
    views: {
        type: Number,
        default: 0
    },
    tags: {
        type: [String],
        default: []
    },
    contentRating: {
        type: String,
        default: 'Unrated'
    },
    aiConfidence: {
        type: Number,
        default: 0
    },
    comments: [{
        text: String,
        timestamp: Number, // in seconds
        user: {
            username: String, // Denormalize for easier access
            _id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
        },
        createdAt: { type: Date, default: Date.now }
    }],
    organizationId: {
        type: String, // For multi-tenancy isolation
    }
}, { timestamps: true });

module.exports = mongoose.model('Video', VideoSchema);
