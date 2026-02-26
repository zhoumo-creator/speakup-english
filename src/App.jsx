import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TeacherCards from './components/TeacherCards';
import BookingCalendar from './components/BookingCalendar';
import Pricing from './components/Pricing';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return hash;
}

function StudentSite() {
  const [bookingTeacher, setBookingTeacher] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        <Hero />

        <TeacherCards
          onBookTeacher={(id) => setBookingTeacher(id)}
        />

        <Pricing />

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-bold text-white" style={{ fontSize: '15px' }}>说吧英语</span>
                    <span className="text-blue-400" style={{ fontSize: '10px' }}>SpeakUp English</span>
                  </div>
                </div>
                <p className="text-gray-400" style={{ fontSize: '13px', lineHeight: '1.8' }}>
                  专业菲律宾外教1对1口语课<br />
                  帮助中国职场人突破英语口语瓶颈<br />
                  性价比最高的外教口语平台
                </p>
              </div>

              {/* Links */}
              <div>
                <h4 className="text-white mb-4" style={{ fontSize: '14px' }}>快速导航</h4>
                <ul className="space-y-2" style={{ listStyle: 'none', padding: 0 }}>
                  {[
                    { href: '#', label: '首页' },
                    { href: '#teachers', label: '老师介绍' },
                    { href: '#pricing', label: '课程价格' },
                  ].map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-gray-400 hover:text-white transition-colors no-underline" style={{ fontSize: '13px' }}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#admin" className="text-gray-400 hover:text-white transition-colors no-underline" style={{ fontSize: '13px' }}>
                      教师入口
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-white mb-4" style={{ fontSize: '14px' }}>我们的老师</h4>
                <ul className="space-y-2" style={{ listStyle: 'none', padding: 0 }}>
                  <li>
                    <a href="#teachers" className="text-gray-400 hover:text-white transition-colors no-underline" style={{ fontSize: '13px' }}>
                      Kat 老师 — 口语私教
                    </a>
                  </li>
                  <li className="mt-4">
                    <span className="text-gray-500" style={{ fontSize: '12px' }}>更多老师即将加入...</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-gray-500" style={{ fontSize: '12px' }}>
                © 2026 说吧英语 SpeakUp English. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>

      <BookingCalendar
        isOpen={!!bookingTeacher}
        teacherId={bookingTeacher}
        onClose={() => setBookingTeacher(null)}
      />
    </div>
  );
}

function AdminSite() {
  const [teacher, setTeacher] = useState(null);

  const handleLogout = () => {
    setTeacher(null);
  };

  if (!teacher) {
    return <AdminLogin onLogin={setTeacher} />;
  }

  return <AdminDashboard teacher={teacher} onLogout={handleLogout} />;
}

export default function App() {
  const hash = useHashRoute();
  const isAdmin = hash === '#admin';

  return isAdmin ? <AdminSite /> : <StudentSite />;
}
