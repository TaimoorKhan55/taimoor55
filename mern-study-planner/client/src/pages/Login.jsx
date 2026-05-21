import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const { login, register } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(email, password);
                toast.success('Logged in successfully');
            } else {
                await register(name, email, password);
                toast.success('Account created successfully');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative z-20">
            <div className="max-w-md w-full glass-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-20 filter blur-xl"></div>
                <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-gradient-to-tr from-pink-400 to-orange-400 rounded-full opacity-20 filter blur-xl"></div>
                
                <div className="text-center mb-8 relative z-10">
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">StudyMaster</h2>
                    <p className="text-gray-600 dark:text-slate-400 font-medium">
                        {isLogin ? 'Welcome back! Please login.' : 'Create your account.'}
                    </p>
                </div>

                <div className="flex mb-6 border-b border-gray-200 dark:border-slate-700">
                    <button 
                        className={`flex-1 pb-3 text-center font-medium ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 dark:text-slate-400'}`}
                        onClick={() => setIsLogin(true)}
                        type="button"
                    >
                        Login
                    </button>
                    <button 
                        className={`flex-1 pb-3 text-center font-medium ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 dark:text-slate-400'}`}
                        onClick={() => setIsLogin(false)}
                        type="button"
                    >
                        Sign Up
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Name</label>
                            <input 
                                type="text" 
                                required 
                                className="input-field" 
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Email Address</label>
                        <input 
                            type="email" 
                            required 
                            className="input-field" 
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Password</label>
                        <input 
                            type="password" 
                            required 
                            className="input-field" 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full mt-6 py-3">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
