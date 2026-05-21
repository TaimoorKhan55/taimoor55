import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, tasksRes] = await Promise.all([
                    api.get('/dashboard/stats'),
                    api.get('/tasks')
                ]);
                setStats(statsRes.data);
                setTasks(tasksRes.data);
                checkDueTasks(tasksRes.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        requestNotificationPermission();
    }, []);

    const requestNotificationPermission = () => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    };

    const checkDueTasks = (tasks) => {
        const today = new Date();
        const todayStr = today.toDateString();
        const lastNotified = localStorage.getItem('taskNotificationDate');

        if (lastNotified === todayStr) return; // Already notified today

        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dueToday = tasks.filter(task => {
            const dueDate = new Date(task.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            return dueDate >= today && dueDate < tomorrow && task.status !== 'Done';
        });

        if (dueToday.length > 0) {
            const message = `You have ${dueToday.length} task${dueToday.length > 1 ? 's' : ''} due today!`;
            toast(message, {
                icon: '📅',
                duration: 5000,
            });

            // Browser notification
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Task Reminder', {
                    body: message,
                    icon: '/vite.svg'
                });
            }

            localStorage.setItem('taskNotificationDate', todayStr);
        }
    };

    if (loading) return <div className="text-center py-20">Loading Dashboard...</div>;

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name}! 👋</h1>
                <p className="text-gray-500 dark:text-slate-400">{format(new Date(), 'EEEE, MMMM do yyyy')}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <div className="card border-l-4 border-l-indigo-500">
                    <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
                    <h3 className="text-2xl font-bold">{stats?.taskStats.total || 0}</h3>
                </div>
                <div className="card border-l-4 border-l-emerald-500">
                    <p className="text-sm text-gray-500 mb-1">Completed Tasks</p>
                    <h3 className="text-2xl font-bold">{stats?.taskStats.completed || 0}</h3>
                </div>
                <div className="card border-l-4 border-l-amber-500">
                    <p className="text-sm text-gray-500 mb-1">Pending Tasks</p>
                    <h3 className="text-2xl font-bold">{stats?.taskStats.pending || 0}</h3>
                </div>
                <div className="card border-l-4 border-l-rose-500 bg-rose-50 dark:bg-slate-800">
                    <p className="text-sm text-rose-500 dark:text-rose-400 mb-1">Overdue Tasks</p>
                    <h3 className="text-2xl font-bold text-rose-600 dark:text-rose-400">{stats?.taskStats.overdue || 0}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Study Insights</h3>
                    <div className="flex items-center justify-between p-4 bg-indigo-50 dark:bg-slate-700 rounded-lg mb-4">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-slate-400">Total Study Hours this Week</p>
                            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats?.studyStats.totalHoursThisWeek} hr</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-3">Hours per Subject</p>
                        {stats?.studyStats.subjects.length === 0 ? (
                            <p className="text-sm text-gray-400">No subjects studied yet</p>
                        ) : (
                            <div className="space-y-3">
                                {Object.entries(stats.studyStats.hoursPerSubject).map(([sub, hours]) => (
                                    <div key={sub} className="flex justify-between items-center bg-gray-50 dark:bg-slate-700 p-2 rounded">
                                        <span className="text-sm font-medium">{sub}</span>
                                        <span className="text-sm text-primary font-bold">{hours}h</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                    <div className="space-y-4">
                        <p className="text-gray-500 text-sm">Jump quickly to managing your planner.</p>
                        <a href="/tasks" className="block w-full text-center btn-primary">Go to Task Manager</a>
                        <a href="/study" className="block w-full text-center bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:hover:bg-slate-600 py-2 px-4 rounded-lg transition-colors font-semibold">Open Study Planner</a>
                    </div>
                </div>
            </div>
            <div className="pb-16 sm:pb-0"></div>
        </div>
    );
};

export default Dashboard;
