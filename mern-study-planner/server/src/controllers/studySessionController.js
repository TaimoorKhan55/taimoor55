const StudySession = require('../models/StudySession');

// @desc    Get all study sessions for user
// @route   GET /api/study-sessions
// @access  Private
const getStudySessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({ user: req.user.id }).sort({ studyDate: 1 });
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create new study session
// @route   POST /api/study-sessions
// @access  Private
const createStudySession = async (req, res) => {
    try {
        const { subject, topic, description, studyDate, startTime, endTime, isCompleted } = req.body;

        if (!subject || !topic || !studyDate || !startTime || !endTime) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const session = await StudySession.create({
            user: req.user.id,
            subject,
            topic,
            description,
            studyDate,
            startTime,
            endTime,
            isCompleted
        });

        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update study session
// @route   PUT /api/study-sessions/:id
// @access  Private
const updateStudySession = async (req, res) => {
    try {
        const session = await StudySession.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        const updatedSession = await StudySession.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedSession);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete study session
// @route   DELETE /api/study-sessions/:id
// @access  Private
const deleteStudySession = async (req, res) => {
    try {
        const session = await StudySession.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await session.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getStudySessions,
    createStudySession,
    updateStudySession,
    deleteStudySession
};
