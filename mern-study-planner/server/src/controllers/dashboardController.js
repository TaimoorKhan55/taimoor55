const Task = require('../models/Task');
const StudySession = require('../models/StudySession');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const now = new Date();

        // 1. Task Statistics
        const tasks = await Task.find({ user: userId });
        
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(t => t.status === 'Done').length;
        const pendingTasks = tasks.filter(t => t.status !== 'Done').length;
        const overdueTasks = tasks.filter(t => {
            const dueDate = new Date(t.dueDate);
            dueDate.setHours(23, 59, 59, 999);
            return t.status !== 'Done' && dueDate < now;
        }).length;

        // 2. Study Session Statistics
        const studySessions = await StudySession.find({ user: userId });

        // Calculate total study hours this week
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);

        const thisWeekSessions = studySessions.filter(s => {
            const sessionDate = new Date(s.studyDate);
            return sessionDate >= startOfWeek && sessionDate <= endOfWeek;
        });

        // total duration is in minutes
        const totalDurationMinutes = thisWeekSessions.reduce((acc, curr) => acc + curr.duration, 0);
        const totalStudyHoursThisWeek = parseFloat((totalDurationMinutes / 60).toFixed(1));

        // Get unique subjects
        const subjectsSet = new Set(studySessions.map(s => s.subject));
        const subjectsStudied = Array.from(subjectsSet);

        // Calculate total study hours per subject
        const subjectHours = {};
        studySessions.forEach(s => {
            if (!subjectHours[s.subject]) subjectHours[s.subject] = 0;
            subjectHours[s.subject] += s.duration;
        });
        
        for (let sub in subjectHours) {
            subjectHours[sub] = parseFloat((subjectHours[sub] / 60).toFixed(1));
        }

        res.status(200).json({
            taskStats: {
                total: totalTasks,
                completed: completedTasks,
                pending: pendingTasks,
                overdue: overdueTasks
            },
            studyStats: {
                totalHoursThisWeek: totalStudyHoursThisWeek,
                subjects: subjectsStudied,
                hoursPerSubject: subjectHours
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getDashboardStats
};
