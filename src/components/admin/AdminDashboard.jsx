import { useState, useMemo } from 'react';

// Generate mock orders
function generateMockOrders(teacherId) {
    const students = [
        { name: '张三', contact: 'zhangsan_wx' },
        { name: '李四', contact: 'lisi_wx' },
        { name: '王五', contact: 'wangwu_wx' },
        { name: '赵六', contact: 'zhaoliu_wx' },
        { name: '钱七', contact: 'qianqi_wx' },
    ];

    const statuses = ['pending', 'confirmed', 'completed'];
    const orders = [];
    const now = new Date();

    for (let i = 0; i < 8; i++) {
        const d = new Date(now);
        d.setDate(now.getDate() + Math.floor(Math.random() * 7));
        const hour = 9 + Math.floor(Math.random() * 12);
        const student = students[Math.floor(Math.random() * students.length)];
        const duration = Math.random() > 0.5 ? 30 : 60;
        const status = i < 2 ? 'pending' : statuses[Math.floor(Math.random() * 3)];

        orders.push({
            id: `ORD-${teacherId}-${String(i + 1).padStart(3, '0')}`,
            student: student.name,
            contact: student.contact,
            date: `${d.getMonth() + 1}月${d.getDate()}日`,
            time: `${String(hour).padStart(2, '0')}:00`,
            duration: `${duration}分钟`,
            price: duration === 30 ? 40 : 60,
            status,
            createdAt: `${now.getMonth() + 1}月${now.getDate() - Math.floor(Math.random() * 3)}日`,
        });
    }
    return orders;
}

// Generate schedule slots
function generateSchedule() {
    const days = [];
    const today = new Date();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        const slots = [];
        for (let h = 9; h <= 21; h++) {
            const seed = d.getDate() * 100 + h;
            slots.push({
                time: `${String(h).padStart(2, '0')}:00`,
                available: seed % 5 !== 0, // pseudo-random
            });
        }
        days.push({
            date: d,
            label: i === 0 ? '今天' : i === 1 ? '明天' : weekdays[d.getDay()],
            dayNum: d.getDate(),
            month: d.getMonth() + 1,
            slots,
        });
    }
    return days;
}

const statusConfig = {
    pending: { label: '待确认', color: 'bg-amber-500/15 text-amber-400 border-amber-500/20', icon: '⏳' },
    confirmed: { label: '已确认', color: 'bg-mint-500/15 text-mint-400 border-mint-500/20', icon: '✅' },
    completed: { label: '已完成', color: 'bg-navy-500/15 text-navy-300 border-navy-500/20', icon: '📝' },
};

export default function AdminDashboard({ teacher, onLogout }) {
    const [activeTab, setActiveTab] = useState('orders');
    const [orders, setOrders] = useState(() => generateMockOrders(teacher.id));
    const [schedule, setSchedule] = useState(() => generateSchedule());
    const [selectedDay, setSelectedDay] = useState(0);
    const [confirmModal, setConfirmModal] = useState(null);

    const pendingCount = orders.filter((o) => o.status === 'pending').length;

    const handleConfirmOrder = (orderId) => {
        setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? { ...o, status: 'confirmed' } : o))
        );
        setConfirmModal(null);
    };

    const handleRejectOrder = (orderId) => {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
        setConfirmModal(null);
    };

    const toggleSlot = (dayIndex, slotIndex) => {
        setSchedule((prev) => {
            const newSchedule = [...prev];
            const day = { ...newSchedule[dayIndex] };
            const slots = [...day.slots];
            slots[slotIndex] = { ...slots[slotIndex], available: !slots[slotIndex].available };
            day.slots = slots;
            newSchedule[dayIndex] = day;
            return newSchedule;
        });
    };

    const tabs = [
        { id: 'orders', label: '订单管理', icon: '📋', badge: pendingCount },
        { id: 'schedule', label: '档期管理', icon: '📅', badge: null },
        { id: 'stats', label: '数据统计', icon: '📊', badge: null },
    ];

    return (
        <div className="min-h-screen">
            {/* Admin Header */}
            <header className="glass-dark border-b border-white/5 sticky top-0 z-40">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-mint-500 to-mint-600 flex items-center justify-center text-white font-bold text-sm">
                                EP
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm">{teacher.name}</p>
                                <p className="text-navy-400 text-xs">教师后台</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <a href="/" className="text-xs text-navy-400 hover:text-mint-400 transition-colors no-underline hidden sm:block">
                                学员页面 →
                            </a>
                            <button
                                onClick={onLogout}
                                className="text-xs px-3 py-1.5 rounded-lg bg-navy-800/60 text-navy-300 hover:text-white hover:bg-navy-700/60 transition-all cursor-pointer border border-navy-700/50"
                            >
                                退出
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                {/* Tab Bar */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer border whitespace-nowrap ${activeTab === tab.id
                                    ? 'bg-mint-500/15 border-mint-500/30 text-mint-400'
                                    : 'bg-navy-800/30 border-navy-700/40 text-navy-300 hover:text-white hover:border-navy-600'
                                }`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                            {tab.badge > 0 && (
                                <span className="w-5 h-5 rounded-full bg-amber-500 text-navy-950 text-xs font-bold flex items-center justify-center">
                                    {tab.badge}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="animate-fade-in">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-white">学员订单</h2>
                            <span className="text-xs text-navy-400">共 {orders.length} 个订单</span>
                        </div>

                        {/* Order List */}
                        <div className="space-y-3">
                            {orders.map((order) => {
                                const sc = statusConfig[order.status];
                                return (
                                    <div key={order.id} className="card p-4 sm:p-5 hover:translate-y-0">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                            {/* Left: Student Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1.5">
                                                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sc.color}`}>
                                                        {sc.icon} {sc.label}
                                                    </span>
                                                    <span className="text-xs text-navy-500">{order.id}</span>
                                                </div>
                                                <p className="text-white font-medium text-sm mb-1">
                                                    👤 {order.student}
                                                    <span className="text-navy-400 text-xs ml-2">({order.contact})</span>
                                                </p>
                                                <div className="flex flex-wrap gap-3 text-xs text-navy-300">
                                                    <span>📅 {order.date} {order.time}</span>
                                                    <span>⏱ {order.duration}</span>
                                                    <span>💰 ¥{order.price}</span>
                                                </div>
                                            </div>

                                            {/* Right: Actions */}
                                            {order.status === 'pending' && (
                                                <div className="flex gap-2 sm:flex-shrink-0">
                                                    <button
                                                        onClick={() => setConfirmModal(order)}
                                                        className="px-4 py-2 rounded-xl bg-mint-500 text-white text-sm font-semibold cursor-pointer border-none hover:bg-mint-600 transition-colors"
                                                    >
                                                        ✓ 确认
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectOrder(order.id)}
                                                        className="px-4 py-2 rounded-xl bg-navy-800/60 text-navy-300 text-sm cursor-pointer border border-navy-700/50 hover:text-red-400 hover:border-red-500/30 transition-all"
                                                    >
                                                        ✕ 拒绝
                                                    </button>
                                                </div>
                                            )}
                                            {order.status === 'confirmed' && (
                                                <button
                                                    onClick={() => {
                                                        setOrders((prev) =>
                                                            prev.map((o) => (o.id === order.id ? { ...o, status: 'completed' } : o))
                                                        );
                                                    }}
                                                    className="px-4 py-2 rounded-xl bg-navy-800/40 text-navy-300 text-sm cursor-pointer border border-navy-700/40 hover:text-mint-400 hover:border-mint-500/30 transition-all sm:flex-shrink-0"
                                                >
                                                    标记完成
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Schedule Tab */}
                {activeTab === 'schedule' && (
                    <div className="animate-fade-in">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-white">档期管理</h2>
                            <p className="text-xs text-navy-400">点击时间格切换状态</p>
                        </div>

                        {/* Day Selector */}
                        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                            {schedule.map((day, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedDay(i)}
                                    className={`flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-xl transition-all cursor-pointer border text-center min-w-[60px] ${selectedDay === i
                                            ? 'bg-mint-500/20 border-mint-500/40 text-white'
                                            : 'bg-navy-800/40 border-navy-700/50 text-navy-300 hover:border-navy-500'
                                        }`}
                                >
                                    <span className="text-xs font-medium">{day.label}</span>
                                    <span className="text-lg font-bold mt-0.5">{day.dayNum}</span>
                                </button>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="flex gap-4 mb-4 text-xs text-navy-400">
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 rounded bg-mint-500/30 border border-mint-500/40" /> 可预约
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="w-3 h-3 rounded bg-navy-800/60 border border-navy-700/40" /> 不可约
                            </span>
                        </div>

                        {/* Time Slots Grid */}
                        <div className="card p-4 sm:p-6">
                            <p className="text-sm text-navy-300 mb-4">
                                {schedule[selectedDay].month}月{schedule[selectedDay].dayNum}日 档期
                            </p>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                                {schedule[selectedDay].slots.map((slot, j) => (
                                    <button
                                        key={slot.time}
                                        onClick={() => toggleSlot(selectedDay, j)}
                                        className={`py-3 rounded-xl text-sm font-medium transition-all cursor-pointer border ${slot.available
                                                ? 'bg-mint-500/15 border-mint-500/30 text-mint-400 hover:bg-mint-500/25'
                                                : 'bg-navy-800/40 border-navy-700/40 text-navy-500 hover:bg-navy-800/60'
                                            }`}
                                    >
                                        {slot.time}
                                        <span className="block text-xs mt-0.5 opacity-60">
                                            {slot.available ? '可约' : '关闭'}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Batch Actions */}
                        <div className="flex gap-3 mt-4">
                            <button
                                onClick={() => {
                                    setSchedule((prev) => {
                                        const s = [...prev];
                                        const d = { ...s[selectedDay] };
                                        d.slots = d.slots.map((sl) => ({ ...sl, available: true }));
                                        s[selectedDay] = d;
                                        return s;
                                    });
                                }}
                                className="px-4 py-2 rounded-xl bg-mint-500/10 text-mint-400 text-sm font-medium cursor-pointer border border-mint-500/20 hover:bg-mint-500/20 transition-all"
                            >
                                全部开放
                            </button>
                            <button
                                onClick={() => {
                                    setSchedule((prev) => {
                                        const s = [...prev];
                                        const d = { ...s[selectedDay] };
                                        d.slots = d.slots.map((sl) => ({ ...sl, available: false }));
                                        s[selectedDay] = d;
                                        return s;
                                    });
                                }}
                                className="px-4 py-2 rounded-xl bg-navy-800/40 text-navy-300 text-sm font-medium cursor-pointer border border-navy-700/40 hover:text-white transition-all"
                            >
                                全部关闭
                            </button>
                        </div>
                    </div>
                )}

                {/* Stats Tab */}
                {activeTab === 'stats' && (
                    <div className="animate-fade-in">
                        <h2 className="text-lg font-bold text-white mb-6">数据统计</h2>

                        {/* Stat Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            {[
                                { label: '本月课时', value: '24', suffix: '节', icon: '📚' },
                                { label: '本月收入', value: '¥1,680', suffix: '', icon: '💰' },
                                { label: '待确认', value: String(pendingCount), suffix: '单', icon: '⏳' },
                                { label: '好评率', value: '98', suffix: '%', icon: '⭐' },
                            ].map((stat, i) => (
                                <div key={i} className="card p-4 text-center hover:translate-y-0">
                                    <span className="text-2xl mb-2 block">{stat.icon}</span>
                                    <p className="text-xl font-extrabold text-white">
                                        {stat.value}<span className="text-sm text-navy-400">{stat.suffix}</span>
                                    </p>
                                    <p className="text-xs text-navy-400 mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Recent Activity */}
                        <div className="card p-5">
                            <h3 className="text-sm font-bold text-white mb-4">近期动态</h3>
                            <div className="space-y-3">
                                {[
                                    { text: '张三 预约了 2月22日 10:00 (60分钟)', time: '2小时前', type: 'new' },
                                    { text: '你确认了 李四的课程', time: '5小时前', type: 'confirm' },
                                    { text: '王五 完成了今日课程', time: '1天前', type: 'done' },
                                    { text: '钱七 预约了 2月23日 14:00 (30分钟)', time: '1天前', type: 'new' },
                                ].map((activity, i) => (
                                    <div key={i} className="flex items-start gap-3 text-sm">
                                        <span className="mt-0.5">
                                            {activity.type === 'new' ? '🔔' : activity.type === 'confirm' ? '✅' : '📝'}
                                        </span>
                                        <div className="flex-1">
                                            <p className="text-navy-200">{activity.text}</p>
                                            <p className="text-xs text-navy-500 mt-0.5">{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Confirm Modal */}
            {confirmModal && (
                <div className="modal-overlay" onClick={() => setConfirmModal(null)}>
                    <div className="modal-content p-6 max-w-sm" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-lg font-bold text-white mb-4">确认订单</h3>
                        <div className="glass rounded-xl p-4 mb-4 text-sm">
                            <p className="text-navy-200 mb-2">👤 学员：<span className="text-white font-medium">{confirmModal.student}</span></p>
                            <p className="text-navy-200 mb-2">📅 时间：<span className="text-white">{confirmModal.date} {confirmModal.time}</span></p>
                            <p className="text-navy-200 mb-2">⏱ 时长：<span className="text-white">{confirmModal.duration}</span></p>
                            <p className="text-navy-200">💰 金额：<span className="text-mint-400 font-semibold">¥{confirmModal.price}</span></p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleConfirmOrder(confirmModal.id)}
                                className="flex-1 py-3 rounded-xl bg-mint-500 text-white font-bold cursor-pointer border-none hover:bg-mint-600 transition-colors"
                            >
                                确认接单
                            </button>
                            <button
                                onClick={() => setConfirmModal(null)}
                                className="flex-1 py-3 rounded-xl bg-navy-800/60 text-navy-300 font-medium cursor-pointer border border-navy-700/50 hover:text-white transition-all"
                            >
                                取消
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
