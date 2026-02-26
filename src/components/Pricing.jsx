import { useState } from 'react';

const plans = [
    {
        id: 'half-hour',
        name: '30 分钟私教课',
        price: 45,
    },
    {
        id: 'full-hour',
        name: '60 分钟私教课',
        price: 70,
    },
];

const packages = [
    { lessons: 20, discount: 0, label: '入门包' },
    { lessons: 40, discount: 5, label: '进阶包' },
    { lessons: 60, discount: 8, label: '冲刺包', hot: true },
];

export default function Pricing() {
    const [selectedDuration, setSelectedDuration] = useState('full-hour');
    const [showPayment, setShowPayment] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);

    const basePrice = selectedDuration === 'half-hour' ? 45 : 70;

    const handlePurchase = (pkg) => {
        setSelectedPackage(pkg);
        setShowPayment(true);
    };

    return (
        <section id="pricing" className="py-16 bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-gray-900 mb-3" style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 700 }}>
                        统一价格，简单透明
                    </h2>
                    <p className="text-gray-400" style={{ fontSize: '15px' }}>
                        所有老师统一收费，20 节课起订。专心学习，不用纠结选哪个价位。
                    </p>
                </div>

                {/* Duration Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex p-1 rounded-2xl bg-gray-100 border border-gray-200">
                        {plans.map((plan) => (
                            <button
                                key={plan.id}
                                onClick={() => setSelectedDuration(plan.id)}
                                className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer border-none ${selectedDuration === plan.id
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                style={{ fontSize: '13px', fontWeight: 600 }}
                            >
                                {plan.name} · ¥{plan.price}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Package Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
                    {packages.map((pkg) => {
                        const total = pkg.lessons * basePrice * (1 - pkg.discount / 100);
                        const perLesson = total / pkg.lessons;
                        return (
                            <div
                                key={pkg.lessons}
                                className={`rounded-2xl overflow-hidden bg-white ${pkg.hot
                                    ? 'ring-2 ring-blue-500 shadow-xl shadow-blue-100'
                                    : 'border border-gray-200 shadow-sm'
                                    }`}
                            >
                                {pkg.hot && (
                                    <div className="bg-blue-600 text-white text-center py-2" style={{ fontSize: '12px', fontWeight: 600 }}>
                                        🔥 最受欢迎
                                    </div>
                                )}
                                <div className="p-6">
                                    <p className="text-blue-500 mb-1" style={{ fontSize: '12px', fontWeight: 600 }}>{pkg.label}</p>
                                    <h3 className="text-gray-900 mb-4" style={{ fontSize: '18px', fontWeight: 700 }}>
                                        {pkg.lessons} 节课
                                    </h3>
                                    <div className="flex items-baseline gap-1 mb-1">
                                        <span className="text-blue-600" style={{ fontSize: '36px', fontWeight: 800 }}>
                                            ¥{Math.round(total)}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 mb-1" style={{ fontSize: '12px' }}>
                                        约 ¥{perLesson.toFixed(1)}/节{pkg.discount > 0 && ` · 省 ${pkg.discount}%`}
                                    </p>
                                    {pkg.discount > 0 && (
                                        <p className="text-gray-400 line-through mb-4" style={{ fontSize: '12px' }}>
                                            原价 ¥{pkg.lessons * basePrice}
                                        </p>
                                    )}
                                    {!pkg.discount && <div className="mb-4" />}

                                    <button
                                        onClick={() => handlePurchase(pkg)}
                                        className={`w-full text-center py-3 rounded-xl transition-colors cursor-pointer border-none ${pkg.hot
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'border border-blue-200 text-blue-600 hover:bg-blue-50 bg-white'
                                            }`}
                                        style={{ fontSize: '14px', fontWeight: 600, border: pkg.hot ? 'none' : '1px solid #BFDBFE' }}
                                    >
                                        选择此方案
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Policy Notice */}
                <div className="bg-white rounded-2xl p-5 max-w-2xl mx-auto mb-8 border border-gray-100">
                    <h4 className="text-gray-700 mb-3 flex items-center gap-2" style={{ fontSize: '14px', fontWeight: 600 }}>
                        📋 购买须知
                    </h4>
                    <ul className="space-y-2 text-gray-500" style={{ fontSize: '13px' }}>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-0.5">•</span>
                            <span><strong>起订量：</strong>20 节课起订，可按需选择 30 分钟或 60 分钟课时。</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-0.5">•</span>
                            <span><strong>课时有效期：</strong>自购买之日起 12 个月内有效。</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">⚠</span>
                            <span><strong>退款政策：</strong>因涉及外币交易结算，购买后不支持退款。如有需要，可将剩余课时转让给他人。</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-0.5">•</span>
                            <span><strong>支付方式：</strong>支持微信支付、支付宝。</span>
                        </li>
                    </ul>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400" style={{ fontSize: '12px' }}>
                    <span className="flex items-center gap-1.5">🔒 安全支付</span>
                    <span className="flex items-center gap-1.5">🔄 支持课时转让</span>
                    <span className="flex items-center gap-1.5">📱 微信/支付宝</span>
                </div>

                {/* Payment Modal */}
                {showPayment && (
                    <div className="modal-overlay" onClick={() => setShowPayment(false)}>
                        <div className="modal-content p-6 sm:p-8 max-w-sm text-center" onClick={(e) => e.stopPropagation()}>
                            <button
                                onClick={() => setShowPayment(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-transparent border-none text-xl"
                            >
                                ✕
                            </button>

                            <h4 className="text-gray-900 mb-2" style={{ fontSize: '18px', fontWeight: 700 }}>扫码支付</h4>
                            <p className="text-gray-500 mb-1" style={{ fontSize: '14px' }}>
                                {selectedPackage?.lessons} 节 × {selectedDuration === 'half-hour' ? '30分钟' : '60分钟'}
                            </p>
                            <p className="text-blue-600 mb-6" style={{ fontSize: '28px', fontWeight: 800 }}>
                                ¥{Math.round(selectedPackage?.lessons * basePrice * (1 - selectedPackage?.discount / 100))}
                            </p>

                            {/* QR Placeholder */}
                            <div className="w-48 h-48 mx-auto rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center mb-6">
                                <span className="text-3xl mb-2">📱</span>
                                <p className="text-gray-400" style={{ fontSize: '12px' }}>二维码占位符</p>
                                <p className="text-gray-300" style={{ fontSize: '11px' }}>接入支付后替换</p>
                            </div>

                            <div className="flex items-center justify-center gap-4 text-gray-500 mb-4" style={{ fontSize: '13px' }}>
                                <span className="flex items-center gap-1">
                                    <span className="w-6 h-6 rounded bg-[#07C160] flex items-center justify-center text-white text-xs font-bold">W</span>
                                    微信
                                </span>
                                <span className="flex items-center gap-1">
                                    <span className="w-6 h-6 rounded bg-[#1677FF] flex items-center justify-center text-white text-xs font-bold">A</span>
                                    支付宝
                                </span>
                            </div>

                            <p className="text-amber-500" style={{ fontSize: '12px' }}>
                                ⚠ 因涉及外币交易，购买后不支持退款，可转让
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
