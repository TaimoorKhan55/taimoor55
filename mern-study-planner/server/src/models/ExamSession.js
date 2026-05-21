const mongoose = require('mongoose');

const examSessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: [true, 'Please provide the exam title (e.g., Final Terms)']
    },
    subject: {
        type: String,
        required: [true, 'Please provide the subject']
    },
    syllabus: {
        type: String, // comma separated chapters or topics
        default: 'All topics'
    },
    examDate: {
        type: Date,
        required: [true, 'Please select the exam date']
    },
    targetGrade: {
        type: String,
        default: 'A'
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('ExamSession', examSessionSchema);
