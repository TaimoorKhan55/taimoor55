const express = require('express');
const router = express.Router();
const { getStudySessions, createStudySession, updateStudySession, deleteStudySession } = require('../controllers/studySessionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getStudySessions).post(protect, createStudySession);
router.route('/:id').put(protect, updateStudySession).delete(protect, deleteStudySession);

module.exports = router;
