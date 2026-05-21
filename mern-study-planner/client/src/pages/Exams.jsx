import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { BiTrash, BiCheck, BiStar } from 'react-icons/bi';

const Exams = () => {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);

    const [title, setTitle] = useState('');
    const [subject, setSubject] = useState('');
    const [syllabus, setSyllabus] = useState('');
    const [examDate, setExamDate] = useState('');
    const [targetGrade, setTargetGrade] = useState('A');

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const res = await api.get('/exams');
            setExams(res.data);
        } catch (error) {
            toast.error('Failed to load exams');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/exams', { title, subject, syllabus, examDate, targetGrade });
            toast.success('Exam session added successfully');
            setTitle(''); setSubject(''); setSyllabus(''); setExamDate(''); setTargetGrade('A');
            fetchExams();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create exam');
        }
    };

    const toggleComplete = async (exam) => {
        try {
            await api.put(`/exams/${exam._id}`, { isCompleted: !exam.isCompleted });
            fetchExams();
        } catch (error) {
            toast.error('Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this exam record?')) return;
        try {
            await api.delete(`/exams/${id}`);
            toast.success('Exam deleted');
            fetchExams();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    if (loading) return <div className="text-center py-20">Loading Exams...</div>;

    return (
        <div className="space-y-6 pb-20 sm:pb-0">
            <h1 className="text-2xl font-bold">Exam Scheduler</h1>

            <div className="card border-t-4 border-t-amber-400">
                <h3 className="font-semibold mb-4 flex items-center gap-2 text-amber-600"><BiStar /> Add New Exam Date</h3>
                <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                        <input type="text" required placeholder="Exam Title (e.g. Mid-Term)" className="input-field" value={title} onChange={e=>setTitle(e.target.value)} />
                    </div>
                    <div>
                        <input type="text" required placeholder="Subject (e.g. Biology)" className="input-field" value={subject} onChange={e=>setSubject(e.target.value)} />
                    </div>
                    <div>
                        <input type="date" required className="input-field border-amber-200" value={examDate} onChange={e=>setExamDate(e.target.value)} />
                    </div>
                    <div className="md:col-span-2">
                        <input type="text" placeholder="Syllabus/Chapters to cover" className="input-field" value={syllabus} onChange={e=>setSyllabus(e.target.value)} />
                    </div>
                    <div>
                        <select className="input-field" value={targetGrade} onChange={e=>setTargetGrade(e.target.value)}>
                            <option value="A+">Target Score: A+</option>
                            <option value="A">Target Score: A</option>
                            <option value="B">Target Score: B</option>
                            <option value="C">Target Score: C</option>
                            <option value="Pass">Target Score: Pass</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 lg:col-span-3 mt-2">
                        <button type="submit" className="btn-primary w-full !bg-amber-500 hover:!bg-amber-600 !text-white shadow-amber-200">Save Exam Date</button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Upcoming Exams</h3>
                {exams.length === 0 ? (
                    <div className="text-center text-gray-500 py-10">No upcoming exams. You're free!</div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {exams.map(e => (
                            <div key={e._id} className={`p-5 rounded-xl border relative ${e.isCompleted ? 'bg-gray-50 border-gray-200 dark:bg-slate-800 opacity-60' : 'bg-white border-amber-200 dark:bg-slate-800 border-l-4 border-l-amber-400 shadow-md'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className={`text-xl font-bold ${e.isCompleted ? 'line-through text-gray-400' : 'text-slate-800 dark:text-slate-100'}`}>{e.title}</h4>
                                        <p className="text-amber-600 font-semibold">{e.subject}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => toggleComplete(e)} title="Mark Complete" className={`p-1.5 rounded-full ${e.isCompleted ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-emerald-100 hover:text-emerald-600'}`}>
                                            <BiCheck size={20} />
                                        </button>
                                        <button onClick={() => handleDelete(e._id)} className="text-red-400 hover:text-red-600 p-1.5 bg-gray-50 rounded-full">
                                            <BiTrash size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-600 dark:text-slate-400 space-y-2 mt-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <span className="p-1 bg-amber-100 text-amber-800 rounded">📅 {format(new Date(e.examDate), 'MMM dd, yyyy')}</span>
                                        <span className="p-1 bg-blue-100 text-blue-800 rounded">🎯 Target: {e.targetGrade}</span>
                                    </p>
                                    <p className="bg-gray-50 p-2 rounded border mt-2"><strong>Syllabus:</strong> {e.syllabus || 'N/A'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Exams;
