import React from 'react';
import { Car, LogIn, LayoutDashboard, Home } from 'lucide-react';

export default function Navbar({ isOwnerLoggedIn, onOpenLogin, onLogout, currentView, setCurrentView }) {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div 
          onClick={() => setCurrentView('home')} 
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Car className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl text-slate-900">SmartPark</span>
        </div>

        {currentView === 'home' && (
          <div className="hidden md:flex gap-8 font-semibold text-slate-600">
            <a href="#live-status" className="hover:text-blue-600 transition">حالة الجراجات</a>
            <a href="#subscriptions" className="hover:text-blue-600 transition">الاشتراكات الشهرية</a>
            <a href="#download" className="hover:text-blue-600 transition">تحميل التطبيق</a>
          </div>
        )}

        <div className="flex items-center gap-3">
          {isOwnerLoggedIn ? (
            <>
              <button
                onClick={() => setCurrentView(currentView === 'home' ? 'owner' : 'home')}
                className="flex items-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-lg font-semibold text-sm transition"
              >
                {currentView === 'home' ? (
                  <>
                    <LayoutDashboard className="w-4 h-4" />
                    <span>بوابة المالك</span>
                  </>
                ) : (
                  <>
                    <Home className="w-4 h-4" />
                    <span>الموقع العام</span>
                  </>
                )}
              </button>
              <button
                onClick={onLogout}
                className="text-slate-500 hover:text-red-600 text-sm font-semibold px-2 py-1"
              >
                خروج
              </button>
            </>
          ) : (
            <button 
              onClick={onOpenLogin}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold text-sm transition"
            >
              <LogIn className="w-4 h-4" />
              <span>بوابة المالك</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
