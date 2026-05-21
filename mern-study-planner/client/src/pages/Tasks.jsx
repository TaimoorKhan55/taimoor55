import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { BiTrash, BiEdit, BiPlus } from 'react-icons/bi';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [dueTime, setDueTime] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetchTasks();
        requestNotificationPermission();
    }, []);

    const requestNotificationPermission = () => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    };

    const checkDueTasks = (tasks) => {
        // Reminder system:
        // 1) Due date ke against in-app countdown/notification.
        // 2) Because UI currently uses date-only for dueDate, we approximate:
        //    - warning: 5-6 seconds after Tasks page loads if task due today
        //    - overdue: end-of-day if not Done

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayStr = today.toDateString();

        // prevent spam once per day for warning
        const lastNotified = localStorage.getItem('taskNotificationDate');
        if (lastNotified === todayStr) {
            return;
        }

        // eslint-disable-next-line global-require
        const { scheduleTaskReminders } = require('../utils/taskReminder');

        const { timers } = scheduleTaskReminders({
            tasks,
            onNotify: ({ type, body, title }) => {
                const message = body || `${title}`;

                if (type === 'warning') {
                    toast(message, { icon: '⏳', duration: 6000 });
                } else {
                    toast(message, { icon: '⚠️', duration: 7000 });
                }

                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification('Task Reminder', { body: message, icon: '/vite.svg' });
                }

                if (type === 'warning') {
                    localStorage.setItem('taskNotificationDate', todayStr);
                }
            }
        });

        window.__taskReminderTimers = timers;
    };

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
            checkDueTasks(res.data);
        } catch (error) {
            // Most common: token missing/expired => 401
            if (error?.response?.status === 401) {
                toast.error('Please login to view tasks');
                return;
            }
            toast.error('Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await api.post('/tasks', {
                title,
                description,
                dueDate,
                priority,
                status: 'To Do'
            });
            toast.success('Task created successfully');
            setTitle(''); setDescription(''); setDueDate(''); setPriority('Medium');
            fetchTasks();
        } catch (error) {
            toast.error('Failed to create task');
        } finally {
            setIsSaving(false);
        }
    };

    const toggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'Done' ? 'To Do' : 'Done';
            await api.put(`/tasks/${task._id}`, { status: newStatus });
            fetchTasks(); // Reload
        } catch (error) {
            toast.error('Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this task?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            toast.success('Task deleted');
            fetchTasks();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    if (loading) return <div className="text-center py-20">Loading Tasks...</div>;

    return (
        <div className="space-y-6 pb-20 sm:pb-0">
            <h1 className="text-2xl font-bold">Task Manager</h1>

            {/* Create Task Form */}
            <div className="card">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><BiPlus /> Add New Task</h3>
                <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <input type="text" required placeholder="Task Title" className="input-field" value={title} onChange={e=>setTitle(e.target.value)} />
                    </div>
                    <div className="md:col-span-2">
                        <input type="text" placeholder="Description (Optional)" className="input-field" value={description} onChange={e=>setDescription(e.target.value)} />
                    </div>
                    <div>
                        <input type="date" required className="input-field" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
                    </div>
                    <div>
                        <select className="input-field" value={priority} onChange={e=>setPriority(e.target.value)}>
                            <option value="High">High Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="Low">Low Priority</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" disabled={isSaving} className="btn-primary w-full">Save Task</button>
                    </div>
                </form>
            </div>

            {/* Task List */}
            <div className="space-y-3">
                {tasks.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No tasks yet. Create one above!</div>
                ) : (
                    tasks.map(task => (
                        <div key={task._id} className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${task.status === 'Done' ? 'bg-gray-50 border-gray-200 dark:bg-slate-800 dark:border-slate-700 opacity-60' : 'bg-white border-gray-200 dark:bg-slate-800 dark:border-slate-600'}`}>
                            <input 
                                type="checkbox" 
                                checked={task.status === 'Done'}
                                onChange={() => toggleStatus(task)}
                                className="w-5 h-5 accent-primary cursor-pointer"
                            />
                            <div className="flex-1 min-w-0">
                                <h4 className={`text-lg font-medium truncate ${task.status === 'Done' ? 'line-through text-gray-500' : ''}`}>{task.title}</h4>
                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                    <span className={`font-semibold px-2 py-0.5 rounded ${task.priority === 'High' ? 'bg-rose-100 text-rose-700' : task.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                        {task.priority}
                                    </span>
                                    <span>Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}</span>
                                </div>
                            </div>
                            <button onClick={() => handleDelete(task._id)} className="text-red-500 hover:text-red-700 p-2">
                                <BiTrash size={20} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Tasks;
