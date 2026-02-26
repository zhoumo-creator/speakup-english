import { useState, useMemo } from 'react';

// Kat's actual weekly availability extracted from her schedule
// Key: day of week (0=Sunday, 1=Monday, ..., 6=Saturday)
// Value: array of available time slots (Beijing time)
const katSchedule = {
    0: ['07:00'], // Sunday: 7-8 AM
    1: ['07:00', '12:00', '12:30', '16:00'], // Monday
    2: ['07:00', '12:00', '12:30', '20:00', '20:30'], // Tuesday
    3: ['07:00', '12:00', '12:30', '20:00', '20:30'], // Wednesday
    4: ['07:00', '12:00', '12:30', '20:00', '20:30'], // Thursday
    5: ['07:00', '12:00', '12:30', '16:00', '22:00'], // Friday
    6: ['12:00', '12:30', '13:30', '14:00'], // Saturday
};

function getNext7Days() {
    const days = [];
    const today = new Date();
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        days.push({
            date: d,
            label: i === 0 ? '今天' : i === 1 ? '明天' : weekdays[d.getDay()],
            dayNum: d.getDate(),
            month: d.getMonth() + 1,
            dayOfWeek: d.getDay(),
        });
    }
    return days;
}

function getAvailableSlots(dayOfWeek) {
    return (katSchedule[dayOfWeek] || []).map(time => ({
        time,
        available: true,
    }));
}

export default function BookingCalendar({ isOpen, teacherId, onClose }) {
    const [selectedDay, setSelectedDay] = useState(0);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [confirmed, setConfirmed] = useState(false);

    const days = useMemo(() => getNext7Days(), []);
    const slots = useMemo(() => getAvailableSlots(days[selectedDay].dayOfWeek), [selectedDay]);

    if (!isOpen || !teacherId) return null;

    const handleConfirm = () => {
        setConfirmed(true);
        setTimeout(() => {
            setConfirmed(false);
            setSelectedSlot(null);
            onClose();
        }, 2500);
    };

    const handleClose = () => {
        setSelectedSlot(null);
        setConfirmed(false);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content p-6 sm:p-8 max-w-lg" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-gray-900" style={{ fontSize: '18px', fontWeight: 700 }}>预约课程</h3>
                        <p className="text-gray-400" style={{ fontSize: '14px' }}>Kat 的可用时间（北京时间）</p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-none text-xl"
                    >
                        ✕
                    </button>
                </div>

                {confirmed ? (
                    /* Success State */
                    <div className="animate-fade-in-up text-center py-12">
                        <div className="text-5xl mb-4 animate-float">🎉</div>
                        <h4 className="text-gray-900 mb-2" style={{ fontSize: '20px', fontWeight: 700 }}>预约成功！</h4>
                        <p className="text-gray-500 mb-2" style={{ fontSize: '14px' }}>
                            {days[selectedDay].month}月{days[selectedDay].dayNum}日 {selectedSlot}
                        </p>
                        <p className="text-blue-500" style={{ fontSize: '13px' }}>
                            我们会通过微信发送课前指南
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Day Selector */}
                        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-1 px-1">
                            {days.map((day, i) => {
                                const daySlots = getAvailableSlots(day.dayOfWeek);
                                const dayAvailCount = daySlots.length;
                                return (
                                    <button
                                        key={i}
                                        onClick={() => { setSelectedDay(i); setSelectedSlot(null); }}
                                        className={`flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-xl transition-all cursor-pointer border text-center min-w-[60px] ${selectedDay === i
                                            ? 'bg-blue-600 border-blue-600 text-white'
                                            : dayAvailCount === 0
                                                ? 'bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300'
                                            }`}
                                    >
                                        <span style={{ fontSize: '12px', fontWeight: 500 }}>{day.label}</span>
                                        <span style={{ fontSize: '18px', fontWeight: 700 }} className="mt-0.5">{day.dayNum}</span>
                                        {dayAvailCount > 0 && (
                                            <span style={{ fontSize: '10px' }} className={selectedDay === i ? 'text-blue-100' : 'text-blue-500'}>
                                                {dayAvailCount}个
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Time Slots */}
                        <div className="mb-6">
                            <p className="text-gray-400 mb-3" style={{ fontSize: '13px' }}>
                                🕐 可选时间 —— {days[selectedDay].month}月{days[selectedDay].dayNum}日
                                {slots.length > 0 && (
                                    <span className="text-blue-500 ml-2">（{slots.length} 个空档）</span>
                                )}
                            </p>

                            {slots.length === 0 ? (
                                <div className="text-center py-8 bg-gray-50 rounded-xl">
                                    <span className="text-3xl mb-3 block">😅</span>
                                    <p className="text-gray-400" style={{ fontSize: '14px' }}>这一天没有空档，试试其他日期吧</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {slots.map((slot) => (
                                        <button
                                            key={slot.time}
                                            onClick={() => setSelectedSlot(slot.time)}
                                            className={`py-2.5 rounded-xl transition-all cursor-pointer border ${selectedSlot === slot.time
                                                ? 'bg-blue-600 border-blue-600 text-white font-bold'
                                                : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                                                }`}
                                            style={{ fontSize: '14px', fontWeight: 500 }}
                                        >
                                            {slot.time}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Selected Info */}
                        {selectedSlot && (
                            <div className="animate-slide-down bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400" style={{ fontSize: '12px' }}>已选择</p>
                                        <p className="text-gray-900 font-semibold">
                                            {days[selectedDay].month}月{days[selectedDay].dayNum}日 {selectedSlot}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-gray-400" style={{ fontSize: '12px' }}>老师</p>
                                        <p className="text-blue-600 font-semibold">Kat</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Confirm Button */}
                        <button
                            onClick={handleConfirm}
                            disabled={!selectedSlot}
                            className={`w-full py-3.5 rounded-xl font-bold transition-all cursor-pointer border-none ${selectedSlot
                                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                            style={{ fontSize: '15px' }}
                        >
                            {selectedSlot ? '立即预约 →' : '请选择时间'}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
