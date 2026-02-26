export default function Hero() {
    const stats = [
        { num: '1v1', label: '私教课程' },
        { num: '1位', label: '精选老师' },
        { num: '¥45', label: '30分钟起步' },
    ];

    return (
        <>
            {/* ─── HERO ─── */}
            <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #E0F2FE 50%, #F0FDF4 100%)' }}>
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full mb-5" style={{ fontSize: '13px' }}>
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                                菲律宾精英私教 · 1对1口语课
                            </div>
                            <h1 className="text-gray-900 mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 700, lineHeight: '1.2' }}>
                                开口说英语<br />
                                <span className="text-blue-600">就从这一节课开始</span>
                            </h1>
                            <p className="text-gray-500 mb-8" style={{ fontSize: '16px', lineHeight: '1.8', maxWidth: '480px' }}>
                                认识你的专属老师 <strong className="text-gray-700">Kat</strong>，
                                菲律宾精英私教1对1口语陪练。
                                统一价格，30分钟¥45起，比线下外教课省60%。
                            </p>
                            <div className="flex flex-wrap gap-3 mb-8">
                                <a
                                    href="#teachers"
                                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 no-underline"
                                    style={{ fontSize: '15px' }}
                                >
                                    了解 Kat 老师
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14m-7-7l7 7-7 7" /></svg>
                                </a>
                                <a
                                    href="#teachers"
                                    className="flex items-center gap-2 bg-white text-blue-600 border border-blue-200 px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors no-underline"
                                    style={{ fontSize: '15px' }}
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                    看老师介绍视频
                                </a>
                            </div>
                            {/* Trust badges */}
                            <div className="flex flex-wrap gap-4">
                                {[
                                    { icon: '🔒', text: '支持课时转让' },
                                    { icon: '⭐', text: '学员好评如潮' },
                                    { icon: '💰', text: '性价比极高' },
                                ].map(({ icon, text }) => (
                                    <div key={text} className="flex items-center gap-1.5 text-gray-500" style={{ fontSize: '12px' }}>
                                        <span className="text-green-500">{icon}</span>
                                        {text}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hero image */}
                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/kat-photo.png"
                                    alt="Kat 老师"
                                    className="w-full object-cover"
                                    style={{ height: '380px' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                            </div>
                            {/* Floating cards */}
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <span className="text-green-600 text-lg">✓</span>
                                </div>
                                <div>
                                    <p className="text-gray-900" style={{ fontSize: '13px', fontWeight: 600 }}>专属1对1私教</p>
                                    <p className="text-gray-400" style={{ fontSize: '11px' }}>Kat 老师在线</p>
                                </div>
                            </div>
                            <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-lg p-3">
                                <div className="flex items-center gap-1 mb-1">
                                    {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-amber-400" style={{ fontSize: '12px' }}>★</span>)}
                                </div>
                                <p className="text-gray-600" style={{ fontSize: '11px' }}>"上课很轻松，老师超耐心！"</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── STATS ─── */}
            <section className="py-8 bg-white border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-3 gap-6 text-center">
                        {stats.map(({ num, label }) => (
                            <div key={label}>
                                <p className="text-blue-600" style={{ fontSize: '28px', fontWeight: 700 }}>{num}</p>
                                <p className="text-gray-400" style={{ fontSize: '13px' }}>{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
