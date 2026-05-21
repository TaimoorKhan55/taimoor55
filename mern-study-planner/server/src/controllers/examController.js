const ExamSession = require('../models/ExamSession');

// @desc    Get all exams for user
// @route   GET /api/exams
// @access  Private
const getExams = async (req, res) => {
    try {
        const exams = await ExamSession.find({ user: req.user.id }).sort({ examDate: 1 });
        res.status(200).json(exams);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create new exam
// @route   POST /api/exams
// @access  Private
const createExam = async (req, res) => {
    try {
        const { title, subject, syllabus, examDate, targetGrade } = req.body;

        if (!title || !subject || !examDate) {
            return res.status(400).json({ message: 'Please provide title, subject and date' });
        }

        const exam = await ExamSession.create({
            user: req.user.id,
            title,
            subject,
            syllabus,
            examDate,
            targetGrade
        });

        res.status(201).json(exam);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update exam
// @route   PUT /api/exams/:id
// @access  Private
const updateExam = async (req, res) => {
    try {
        const exam = await ExamSession.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({ message: 'Exam not found' });
        }

        if (exam.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        const updatedExam = await ExamSession.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedExam);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete exam
// @route   DELETE /api/exams/:id
// @access  Private
const deleteExam = async (req, res) => {
    try {
        const exam = await ExamSession.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({ message: 'Exam not found' });
        }

        if (exam.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await exam.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getExams,
    createExam,
    updateExam,
    deleteExam
};
