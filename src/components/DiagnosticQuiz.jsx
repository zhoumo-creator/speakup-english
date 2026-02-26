import { useState } from 'react';

const questions = [
    {
        title: '你的学习动机是？',
        subtitle: '选择最符合你的场景',
        icon: '🎯',
        options: [
            { value: 'interview', label: '外企面试', icon: '💼', teacher: 'A' },
            { value: 'meeting', label: '商务会议', icon: '🤝', teacher: 'A' },
            { value: 'social', label: '社交口语', icon: '💬', teacher: 'C' },
            { value: 'beginner', label: '零基础入门', icon: '🌱', teacher: 'B' },
            { value: 'kids', label: '孩子教育', icon: '👶', teacher: 'C' },
        ],
    },
    {
        title: '你的英语现状如何？',
        subtitle: '诚实评估，我们帮你匹配',
        icon: '📊',
        options: [
            { value: 'shy', label: '不敢开口', icon: '😰', teacher: 'B' },
            { value: 'broken', label: '单词跳动', icon: '🔤', teacher: 'B' },
            { value: 'passive', label: '听得懂说不出', icon: '👂', teacher: 'A' },
            { value: 'polish', label: '想追求地道', icon: '✨', teacher: 'C' },
        ],
    },
    {
        title: '你期望的学习频率？',
        subtitle: '高频输入 = 更快进步',
        icon: '⏰',
        options: [
            { value: 'daily', label: '每天 25min', icon: '🔥', teacher: null },
            { value: 'weekly3', label: '每周 3 次', icon: '📅', teacher: null },
            { value: 'intensive', label: '突击提升', icon: '🚀', teacher: null },
        ],
    },
];

const teacherInfo = {
    A: { name: 'Ms. Angela', title: '职场英语专家', emoji: '👩‍💼' },
    B: { name: 'Ms. Joy', title: '零基础入门专家', emoji: '👩‍🏫' },
    C: { name: 'Mr. Marco', title: '口语全能达人', emoji: '👨‍🏫' },
};

export default function DiagnosticQuiz({ isOpen, onClose, onResult }) {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [resultTeacher, setResultTeacher] = useState(null);

    if (!isOpen) return null;

    const handleSelect = (option) => {
        const newAnswers = [...answers, option];
        setAnswers(newAnswers);

        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            // Calculate teacher match
            const scores = { A: 0, B: 0, C: 0 };
            newAnswers.forEach((ans) => {
                if (ans.teacher) scores[ans.teacher]++;
            });
            const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
            setResultTeacher(best);
            setShowResult(true);
        }
    };

    const handleClose = () => {
        setStep(0);
        setAnswers([]);
        setShowResult(false);
        setResultTeacher(null);
        onClose();
    };

    const handleViewTeacher = () => {
        if (resultTeacher) {
            onResult(resultTeacher);
        }
        handleClose();
    };

    const q = questions[step];
    const progress = showResult ? 100 : ((step + 1) / questions.length) * 100;

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-navy-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none text-xl"
                >
                    ✕
                </button>

                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-mint-500 to-mint-400 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-xs text-navy-400 mt-2">
                        {showResult ? '诊断完成 ✓' : `第 ${step + 1} / ${questions.length} 步`}
                    </p>
                </div>

                {!showResult ? (
                    /* Question View */
                    <div className="animate-fade-in" key={step}>
                        <div className="text-center mb-6">
                            <span className="text-4xl mb-3 block">{q.icon}</span>
                            <h3 className="text-xl font-bold text-white mb-1">{q.title}</h3>
                            <p className="text-sm text-navy-300">{q.subtitle}</p>
                        </div>

                        <div className="flex flex-col gap-3">
                            {q.options.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => handleSelect(opt)}
                                    className="w-full flex items-center gap-3 p-4 rounded-2xl bg-navy-800/40 border border-navy-700/50 hover:border-mint-500/40 hover:bg-navy-800/70 transition-all text-left cursor-pointer group"
                                >
                                    <span className="text-2xl group-hover:scale-110 transition-transform">{opt.icon}</span>
                                    <span className="text-white font-medium">{opt.label}</span>
                                    <svg className="ml-auto w-5 h-5 text-navy-500 group-hover:text-mint-400 transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Result View */
                    <div className="animate-fade-in-up text-center py-4">
                        <span className="text-5xl block mb-4">{teacherInfo[resultTeacher].emoji}</span>
                        <p className="text-sm text-mint-400 font-semibold mb-2">🎉 诊断完成</p>
                        <h3 className="text-2xl font-bold text-white mb-1">
                            最匹配你的老师
                        </h3>
                        <p className="text-xl font-semibold gradient-text mb-1">
                            {teacherInfo[resultTeacher].name}
                        </p>
                        <p className="text-sm text-navy-300 mb-6">
                            {teacherInfo[resultTeacher].title}
                        </p>

                        <div className="glass rounded-2xl p-4 mb-6 text-left">
                            <p className="text-xs text-navy-300 mb-2">📋 你的学习档案</p>
                            <div className="flex flex-wrap gap-2">
                                {answers.map((ans, i) => (
                                    <span key={i} className="tag text-xs">
                                        {ans.icon} {ans.label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleViewTeacher}
                            className="cta-btn w-full text-base"
                        >
                            查看 {teacherInfo[resultTeacher].name} 的档期 →
                        </button>
                        <button
                            onClick={handleClose}
                            className="mt-3 text-sm text-navy-400 hover:text-white transition-colors bg-transparent border-none cursor-pointer w-full py-2"
                        >
                            稍后再看
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
