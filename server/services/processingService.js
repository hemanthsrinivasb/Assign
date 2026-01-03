
const Video = require('../models/Video');

const simulateProcessing = async (videoId, io) => {
    console.log(`Starting processing for video ${videoId}`);

    try {
        const video = await Video.findById(videoId);
        if (!video) return;

        // Simulate analysis delay and progress
        let progress = 0;
        const interval = setInterval(async () => {
            progress += 20;
            io.emit('videoProgress', { videoId, progress });

            if (progress >= 100) {
                clearInterval(interval);

                // Randomly determine sensitivity for demo
                // 95% safe, 5% flagged (Adjusted per user feedback)
                const isSafe = Math.random() > 0.05;
                video.status = isSafe ? 'safe' : 'flagged';
                video.sensitivityDetails = isSafe
                    ? 'Content analysis passed. Safe for all audiences.'
                    : 'Flagged: Potential sensitive content detected (simulated).';

                // New "AI" Features
                const mockTags = ['Technology', 'Nature', 'Gaming', 'Vlog', 'Education', 'Music', 'Sci-Fi', 'Documentary'];
                const mockRatings = ['G', 'PG', 'PG-13', 'R'];

                // Pick 3 random tags
                const shuffled = mockTags.sort(() => 0.5 - Math.random());
                video.tags = shuffled.slice(0, 3);

                video.contentRating = mockRatings[Math.floor(Math.random() * mockRatings.length)];
                // Higher confidence for "Safe" videos
                video.aiConfidence = isSafe ? Math.floor(Math.random() * (99 - 90) + 90) : Math.floor(Math.random() * (85 - 70) + 70);

                await video.save();

                io.emit('videoStatusUpdate', {
                    videoId,
                    status: video.status,
                    sensitivityDetails: video.sensitivityDetails,
                    tags: video.tags,
                    contentRating: video.contentRating,
                    aiConfidence: video.aiConfidence
                });

                console.log(`Video ${videoId} processed: ${video.status}`);
            }
        }, 2000); // 10 sec total processing time (5 steps * 2s)

    } catch (error) {
        console.error('Processing error:', error);
    }
};

module.exports = { simulateProcessing };
