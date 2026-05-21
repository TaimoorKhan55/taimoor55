import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BiTask, BiBookOpen, BiLogOut, BiHome, BiUser, BiStar } from 'react-icons/bi';

const Navbar = () => {
    const { logout, user } = useContext(AuthContext);

    return (
        <>
            {/* Top Navbar for Mobile */}
            <nav className="fixed top-0 w-full glass border-b border-gray-200/50 dark:border-slate-700/50 z-50 sm:hidden flex items-center justify-between px-4 py-3">
                <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">StudyMaster</span>
                <button onClick={logout} className="text-red-500">
                    <BiLogOut size={24} />
                </button>
            </nav>

            {/* Sidebar */}
            <aside className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0 glass border-r border-gray-200/50 dark:border-slate-700/50">
                <div className="h-full px-4 py-6 overflow-y-auto flex flex-col">
                    <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-8 px-2 hidden sm:block">StudyMaster</span>
                    
                    <ul className="space-y-2 font-medium flex-1">
                        <li>
                            <NavLink to="/" className={({isActive}) => `flex items-center p-3 rounded-lg group transition-colors ${isActive ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700'}`}>
                                <BiHome size={22} />
                                <span className="ms-3">Dashboard</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/tasks" className={({isActive}) => `flex items-center p-3 rounded-lg group transition-colors ${isActive ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700'}`}>
                                <BiTask size={22} />
                                <span className="ms-3">Task Manager</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/study" className={({isActive}) => `flex items-center p-3 rounded-lg group transition-colors ${isActive ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700'}`}>
                                <BiBookOpen size={22} />
                                <span className="ms-3">Study Planner</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/exams" className={({isActive}) => `flex items-center p-3 rounded-lg group transition-colors ${isActive ? 'bg-primary text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700'}`}>
                                <BiStar size={22} />
                                <span className="ms-3">Exam Scheduler</span>
                            </NavLink>
                        </li>
                    </ul>

                    {/* Bottom User Area */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex items-center p-2 mb-4 text-slate-800 dark:text-slate-200">
                            <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-white font-bold">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-3 overflow-hidden">
                                <p className="text-sm font-medium truncate">{user?.name}</p>
                                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                            </div>
                        </div>
                        <button onClick={logout} className="flex items-center p-3 w-full rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                            <BiLogOut size={22} />
                            <span className="ms-3">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>
            
            {/* Mobile Bottom Navigation */}
            <div className="fixed bottom-0 z-50 w-full h-16 glass border-t border-gray-200/50 dark:border-slate-700/50 sm:hidden">
                <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
                    <NavLink to="/" className={({isActive}) => `inline-flex flex-col items-center justify-center px-5 group ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                        <BiHome size={24} />
                    </NavLink>
                    <NavLink to="/tasks" className={({isActive}) => `inline-flex flex-col items-center justify-center px-5 group ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                        <BiTask size={24} />
                    </NavLink>
                    <NavLink to="/study" className={({isActive}) => `inline-flex flex-col items-center justify-center px-5 group ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                        <BiBookOpen size={24} />
                    </NavLink>
                    <NavLink to="/exams" className={({isActive}) => `inline-flex flex-col items-center justify-center px-5 group ${isActive ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                        <BiStar size={24} />
                    </NavLink>
                </div>
            </div>
        </>
    );
};

export default Navbar;
