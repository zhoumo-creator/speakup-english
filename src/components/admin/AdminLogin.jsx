import { useState } from 'react';

const TEACHER_CREDENTIALS = {
    angela: { password: 'angela2026', name: 'Ms. Angela', id: 'A' },
    joy: { password: 'joy2026', name: 'Ms. Joy', id: 'B' },
    marco: { password: 'marco2026', name: 'Mr. Marco', id: 'C' },
};

export default function AdminLogin({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        setTimeout(() => {
            const teacher = TEACHER_CREDENTIALS[username.toLowerCase()];
            if (teacher && teacher.password === password) {
                onLogin({ ...teacher, username: username.toLowerCase() });
            } else {
                setError('用户名或密码错误');
            }
            setLoading(false);
        }, 600);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 relative">
            {/* Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-mint-500/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-navy-500/8 rounded-full blur-[80px]" />
            </div>

            <div className="relative z-10 w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8 animate-fade-in-up">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-mint-500 to-mint-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                        EP
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-1">教师后台</h1>
                    <p className="text-sm text-navy-300">管理你的课程档期和学员订单</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="card p-6 sm:p-8 animate-fade-in-up delay-100">
                    <div className="mb-5">
                        <label className="block text-sm font-medium text-navy-200 mb-2">用户名</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="输入教师用户名"
                            className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-navy-700/50 text-white placeholder-navy-500 focus:outline-none focus:border-mint-500/50 focus:ring-1 focus:ring-mint-500/20 transition-all text-sm"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-navy-200 mb-2">密码</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="输入密码"
                            className="w-full px-4 py-3 rounded-xl bg-navy-800/50 border border-navy-700/50 text-white placeholder-navy-500 focus:outline-none focus:border-mint-500/50 focus:ring-1 focus:ring-mint-500/20 transition-all text-sm"
                            required
                        />
                    </div>

                    {error && (
                        <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="cta-btn w-full text-base disabled:opacity-50"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" className="opacity-75" />
                                </svg>
                                登录中...
                            </span>
                        ) : '登录'}
                    </button>
                </form>

                {/* Demo Hint */}
                <div className="mt-6 glass rounded-2xl p-4 animate-fade-in-up delay-200">
                    <p className="text-xs text-navy-400 mb-2">🔑 演示账号</p>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                        {Object.entries(TEACHER_CREDENTIALS).map(([user, info]) => (
                            <button
                                key={user}
                                onClick={() => { setUsername(user); setPassword(info.password); }}
                                className="bg-navy-800/40 border border-navy-700/30 rounded-lg p-2 text-center hover:border-mint-500/30 transition-all cursor-pointer"
                            >
                                <p className="text-white font-medium">{info.name}</p>
                                <p className="text-navy-500">{user}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Back Link */}
                <div className="text-center mt-6">
                    <a href="/" className="text-sm text-navy-400 hover:text-mint-400 transition-colors no-underline">
                        ← 返回学员页面
                    </a>
                </div>
            </div>
        </div>
    );
}
