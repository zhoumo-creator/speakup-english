import { useState } from 'react';

const teacher = {
    id: 'kat',
    name: 'Kat',
    fullName: 'Katrina Paula',
    title: '资深ESL私教 · 8年教学经验',
    tags: ['8年经验', 'IELTS认证', '成人&儿童', '美式/英式口音', '零基础友好', '商务英语'],
    bio: '大家好！我是 Kat，一名拥有 8 年国际英语教学经验的 ESL 老师。我的学员遍布日本、韩国、西班牙、德国、中国、印度等多个国家，成人和儿童课程都非常擅长。',
    highlights: [
        '持有 IELTS 认证 及 少儿英语教学资质',
        '可教授：日常口语 · 商务英语 · 旅行英语 · 零基础入门',
        '专注提升：发音纠正 · 听力提升 · 口音训练 · 开口自信',
        '可按需切换 美式/英式 口音教学',
    ],
    quote: '"Learning English should be enjoyable and pressure-free — let\'s start your English journey together!"',
};

export default function TeacherCards({ onBookTeacher }) {
    const [showVideo, setShowVideo] = useState(false);

    return (
        <section id="teachers" className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-gray-900 mb-3" style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 700 }}>
                        认识你的专属老师
                    </h2>
                    <p className="text-gray-400" style={{ fontSize: '15px' }}>
                        一对一精品私教，确保每节课都有针对性和高质量
                    </p>
                </div>

                {/* Kat's Card */}
                <div className="max-w-3xl mx-auto mb-10">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
                        {/* Video / Image Area */}
                        <div className="relative overflow-hidden cursor-pointer group" style={{ height: '320px' }} onClick={() => setShowVideo(true)}>
                            {showVideo ? (
                                <video
                                    src="/kat-intro.mp4"
                                    controls
                                    autoPlay
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <>
                                    <img
                                        src="/kat-photo.png"
                                        alt="Kat 老师"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                    {/* Play button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all shadow-lg">
                                            <svg className="w-6 h-6 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                    {/* Teacher badge */}
                                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
                                            <img src="/kat-photo.png" alt="Kat" className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold" style={{ fontSize: '16px' }}>Kat 老师</p>
                                            <p className="text-white/80" style={{ fontSize: '12px' }}>▶ 点击观看自我介绍视频</p>
                                        </div>
                                    </div>
                                    {/* Online badge */}
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-1.5" style={{ fontSize: '11px' }}>
                                            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                            在线
                                        </span>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Card Body */}
                        <div className="p-6">
                            {/* Name & Title */}
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-gray-900 mb-0.5" style={{ fontSize: '22px', fontWeight: 700 }}>{teacher.name}</h3>
                                    <p className="text-gray-400" style={{ fontSize: '13px' }}>{teacher.fullName}</p>
                                    <p className="text-blue-500 mt-1" style={{ fontSize: '14px', fontWeight: 600 }}>{teacher.title}</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <span key={i} className="text-amber-400" style={{ fontSize: '16px' }}>★</span>
                                    ))}
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {teacher.tags.map((tag) => (
                                    <span key={tag} className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full" style={{ fontSize: '12px' }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bio */}
                            <p className="text-gray-600 mb-4" style={{ fontSize: '14px', lineHeight: '1.8' }}>
                                {teacher.bio}
                            </p>

                            {/* Highlights */}
                            <div className="bg-blue-50/50 rounded-xl p-4 mb-4 border border-blue-100/50">
                                <p className="text-gray-700 mb-2" style={{ fontSize: '13px', fontWeight: 600 }}>✨ 教学亮点</p>
                                <ul className="space-y-1.5" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {teacher.highlights.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-gray-500" style={{ fontSize: '13px' }}>
                                            <span className="text-green-500 mt-0.5">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Quote */}
                            <p className="text-blue-500 italic mb-6" style={{ fontSize: '13px' }}>
                                {teacher.quote}
                            </p>

                            {/* Price & CTA */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <div>
                                    <span className="text-gray-400" style={{ fontSize: '12px' }}>30分钟/节</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-blue-600 font-bold" style={{ fontSize: '24px' }}>¥45</span>
                                        <span className="text-gray-400" style={{ fontSize: '12px' }}>起</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => onBookTeacher(teacher.id)}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer border-none shadow-md shadow-blue-200"
                                    style={{ fontSize: '14px', fontWeight: 600 }}
                                >
                                    查看档期 · 立即预约
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Coming Soon */}
                <div className="max-w-3xl mx-auto">
                    <div className="bg-gray-50 rounded-2xl p-8 flex flex-col items-center text-center border border-gray-100">
                        <div className="text-5xl mb-4">🚀</div>
                        <h3 className="text-gray-800 mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>好老师赶来中……</h3>
                        <p className="text-gray-400 max-w-md" style={{ fontSize: '14px', lineHeight: '1.7' }}>
                            我们正在严格筛选更多优秀的英语老师，敬请期待！每一位新老师都会经过层层考核，确保教学质量。
                        </p>
                        <div className="mt-5 flex items-center gap-3">
                            <div className="coming-soon-dot" />
                            <div className="coming-soon-dot" style={{ animationDelay: '0.3s' }} />
                            <div className="coming-soon-dot" style={{ animationDelay: '0.6s' }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
