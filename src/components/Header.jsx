import { useState, useEffect } from 'react';

export default function Header({ onMySchedule }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'}`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 no-underline">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-bold text-gray-900" style={{ fontSize: '15px' }}>说吧英语</span>
                            <span className="text-blue-500" style={{ fontSize: '10px' }}>SpeakUp English</span>
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        <a href="#" className="px-4 py-2 rounded-lg text-blue-600 bg-blue-50 no-underline" style={{ fontSize: '14px' }}>首页</a>
                        <a href="#teachers" className="px-4 py-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors no-underline" style={{ fontSize: '14px' }}>老师介绍</a>
                        <a href="#pricing" className="px-4 py-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors no-underline" style={{ fontSize: '14px' }}>课程价格</a>
                    </nav>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="#teachers"
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors no-underline"
                            style={{ fontSize: '14px' }}
                        >
                            预约课程 ¥45起
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-gray-600 p-2 cursor-pointer bg-transparent border-none rounded-lg hover:bg-gray-100"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            {mobileOpen ? (
                                <path d="M6 6l12 12M6 18L18 6" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-4 animate-slide-down bg-white border-t border-gray-100">
                        <div className="flex flex-col gap-1 pt-3">
                            <a href="#" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-lg text-blue-600 bg-blue-50 no-underline" style={{ fontSize: '14px' }}>首页</a>
                            <a href="#teachers" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 no-underline" style={{ fontSize: '14px' }}>老师介绍</a>
                            <a href="#pricing" onClick={() => setMobileOpen(false)} className="px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 no-underline" style={{ fontSize: '14px' }}>课程价格</a>
                            <a
                                href="#teachers"
                                onClick={() => setMobileOpen(false)}
                                className="mt-2 bg-blue-600 text-white text-center px-4 py-3 rounded-lg no-underline"
                                style={{ fontSize: '14px' }}
                            >
                                预约课程 ¥45起
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
