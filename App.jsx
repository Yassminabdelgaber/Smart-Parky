import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import OwnerPortal from './pages/OwnerPortal';
import { initialGarages, initialSubscriptions } from './data/mockData';

export default function App() {
  const [garages, setGarages] = useState(initialGarages);
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('home'); // 'home' or 'owner'
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [email, setEmail] = useState('owner@smartpark.com');
  const [password, setPassword] = useState('123456');

  const handleLogin = (e) => {
    e.preventDefault();
    setIsOwnerLoggedIn(true);
    setIsLoginModalOpen(false);
    setCurrentView('owner');
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    setCurrentView('home');
  };

  const handleUpdatePrice = (id, newPrice) => {
    setGarages(garages.map(g => g.id === id ? { ...g, price: newPrice } : g));
  };

  const handleSimulateGate = (id, direction) => {
    setGarages(garages.map(g => {
      if (g.id !== id) return g;
      if (direction === 'in' && g.available > 0) {
        return { ...g, available: g.available - 1 };
      }
      if (direction === 'out' && g.available < g.total) {
        return { ...g, available: g.available + 1, todayRevenue: g.todayRevenue + g.price };
      }
      return g;
    }));
  };

  const handleAddSubscription = (newSub) => {
    const entry = {
      id: `SUB-${100 + subscriptions.length + 1}`,
      ...newSub,
      status: 'قيد المراجعة'
    };
    setSubscriptions([entry, ...subscriptions]);
  };

  const handleUpdateSubStatus = (id, status) => {
    setSubscriptions(subscriptions.map(s => s.id === id ? { ...s, status } : s));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <Navbar
        isOwnerLoggedIn={isOwnerLoggedIn}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <main className="flex-grow">
        {currentView === 'home' ? (
          <LandingPage
            garages={garages}
            onAddSubscription={handleAddSubscription}
          />
        ) : (
          <OwnerPortal
            garages={garages}
            onUpdatePrice={handleUpdatePrice}
            onSimulateGate={handleSimulateGate}
            subscriptions={subscriptions}
            onUpdateSubStatus={handleUpdateSubStatus}
          />
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
        <p>© 2026 SmartPark Graduation Project — منظومة إدارة المواقف الذكية (ويب • موبايل • ديسكتوب)</p>
      </footer>

      {/* Owner Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold">بوابة دخول المالك</h3>
              </div>
              <button onClick={() => setIsLoginModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">كلمة المرور</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg">
                دخول للوحة المتابعة السحابية
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
