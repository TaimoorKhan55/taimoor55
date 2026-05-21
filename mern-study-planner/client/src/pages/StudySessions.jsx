import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { BiTrash, BiCheck, BiBookOpen } from 'react-icons/bi';

const StudySessions = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    const [subject, setSubject] = useState('');
    const [topic, setTopic] = useState('');
    const [studyDate, setStudyDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {
        try {
            const res = await api.get('/study-sessions');
            setSessions(res.data);
        } catch (error) {
            toast.error('Failed to load study sessions');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/study-sessions', { subject, topic, studyDate, startTime, endTime });
            toast.success('Session added successfully');
            setSubject(''); setTopic(''); setStudyDate(''); setStartTime(''); setEndTime('');
            fetchSessions();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create session');
        }
    };

    const toggleComplete = async (session) => {
        try {
            await api.put(`/study-sessions/${session._id}`, { isCompleted: !session.isCompleted });
            fetchSessions();
        } catch (error) {
            toast.error('Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this session?')) return;
        try {
            await api.delete(`/study-sessions/${id}`);
            toast.success('Session deleted');
            fetchSessions();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    if (loading) return <div className="text-center py-20">Loading Sessions...</div>;

    return (
        <div className="space-y-6 pb-20 sm:pb-0">
            <h1 className="text-2xl font-bold">Study Planner</h1>

            <div className="card">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><BiBookOpen /> Plan a Session</h3>
                <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <input type="text" required placeholder="Subject (e.g. Math, React)" className="input-field" value={subject} onChange={e=>setSubject(e.target.value)} />
                    </div>
                    <div>
                        <input type="text" required placeholder="Topic (e.g. Algebra)" className="input-field" value={topic} onChange={e=>setTopic(e.target.value)} />
                    </div>
                    <div className="md:col-span-2">
                        <input type="date" required className="input-field" value={studyDate} onChange={e=>setStudyDate(e.target.value)} />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500">Start Time</label>
                        <input type="time" required className="input-field" value={startTime} onChange={e=>setStartTime(e.target.value)} />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500">End Time</label>
                        <input type="time" required className="input-field" value={endTime} onChange={e=>setEndTime(e.target.value)} />
                    </div>
                    <div className="md:col-span-2 mt-2">
                        <button type="submit" className="btn-primary w-full">Schedule Session</button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Upcoming & Past Sessions</h3>
                {sessions.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No sessions scheduled.</div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {sessions.map(s => (
                            <div key={s._id} className={`p-5 rounded-xl border relative ${s.isCompleted ? 'bg-emerald-50 border-emerald-200 dark:bg-slate-800' : 'bg-white border-indigo-100 dark:bg-slate-800 border-l-4 border-l-indigo-500 shadow-sm'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className={`text-lg font-bold ${s.isCompleted ? 'line-through text-gray-500' : 'text-slate-800 dark:text-slate-100'}`}>{s.subject}: {s.topic}</h4>
                                    <div className="flex gap-2">
                                        <button onClick={() => toggleComplete(s)} title="Mark Complete" className={`p-1.5 rounded-full ${s.isCompleted ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-emerald-100 hover:text-emerald-600'}`}>
                                            <BiCheck size={20} />
                                        </button>
                                        <button onClick={() => handleDelete(s._id)} className="text-red-400 hover:text-red-600 p-1.5 bg-gray-50 rounded-full">
                                            <BiTrash size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-600 dark:text-slate-400 space-y-1">
                                    <p>📅 {format(new Date(s.studyDate), 'EEEE, MMM dd, yyyy')}</p>
                                    <p>⏰ {s.startTime} - {s.endTime} ({s.duration} min)</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudySessions;
