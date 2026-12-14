import React, { useState } from 'react';
import { Smartphone, CheckCircle2, MapPin, Shield, Clock, X } from 'lucide-react';

export default function LandingPage({ garages, onAddSubscription }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    customerName: '',
    plateNumber: '',
    phone: '',
    garageName: garages[0]?.name || ''
  });
  const [successMsg, setSuccessMsg] = useState('');

  const plans = [
    {
      title: "باقة الموظفين",
      desc: "ركن يومي لمدة 10 ساعات (أيام العمل)",
      price: "600",
      features: ["دخول تلقائي بقراءة اللوحة", "مكان مضمون من 8 ص إلى 6 م", "إشعارات عبر التطبيق"],
      popular: false
    },
    {
      title: "الباقة الذهبية (24/7)",
      desc: "دخول وخروج غير محدود طوال الشهر",
      price: "1,000",
      features: ["باكية محجوزة باسمك ورقم سيارتك", "متاح 24 ساعة طوال الأسبوع", "أولوية في الأماكن القريبة للمخارج"],
      popular: true
    },
    {
      title: "باقة الشركات",
      desc: "تبدأ من 5 سيارات فأكثر للشركة",
      price: "4,500",
      features: ["إدارة سيارات الموظفين من حساب واحد", "فاتورة ضريبية شهرية مجمعة", "خصم 15% على الساعات الإضافية"],
      popular: false
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddSubscription({
      ...formData,
      plan: selectedPlan
    });
    setSelectedPlan(null);
    setFormData({ customerName: '', plateNumber: '', phone: '', garageName: garages[0]?.name || '' });
    setSuccessMsg('تم إرسال طلب الاشتراك بنجاح! سيظهر الآن في بوابة المالك للمراجعة.');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  return (
    <div>
      {successMsg && (
        <div className="bg-emerald-600 text-white text-center py-3 px-4 font-semibold">
          {successMsg}
        </div>
      )}

      {/* Hero Section */}
      <header className="bg-gradient-to-l from-blue-700 to-indigo-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="bg-blue-500/30 text-blue-100 text-sm font-semibold px-4 py-1.5 rounded-full">
            منظومة متكاملة: ويب • موبايل • ديسكتوب
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-6 leading-tight">
            اركن سيارتك بذكاء، وأدر جراجك من أي مكان
          </h1>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            نظام إدارة مواقف السيارات الذكي المدعوم بالتعرف على اللوحات (ANPR) والحجز اللحظي عبر الهاتف، مع بوابة متابعة سحابية لأصحاب الجراجات.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <a href="#subscriptions" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 py-3 rounded-xl shadow-lg transition">
              اشترك في الباقات الشهرية
            </a>
            <a href="#download" className="bg-blue-600 border border-blue-400 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition">
              حمّل تطبيق السائقين
            </a>
          </div>
        </div>
      </header>

      {/* Live Garage Status */}
      <section id="live-status" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">حالة الجراجات الآن (مباشر)</h2>
          <p className="text-slate-500 mt-2">بيانات محدثة لحظياً من بوابات الديسكتوب وحساسات المواقف</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {garages.map((garage) => {
            const isLow = garage.available < 10;
            const occupancyPercent = Math.round(((garage.total - garage.available) / garage.total) * 100);
            return (
              <div key={garage.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-slate-800">{garage.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${isLow ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {isLow ? 'شبه ممتلئ' : 'متاح'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  <span>{garage.location}</span>
                </p>

                <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                  <div 
                    className={`h-2 rounded-full ${isLow ? 'bg-red-500' : 'bg-blue-600'}`} 
                    style={{ width: `${occupancyPercent}%` }}
                  />
                </div>

                <div className="flex justify-between items-end pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400">الأماكن المتاحة</p>
                    <p className="text-2xl font-extrabold text-blue-600">
                      {garage.available} <span className="text-sm font-normal text-slate-400">/ {garage.total}</span>
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-400">سعر الساعة</p>
                    <p className="font-bold text-slate-700">{garage.price} ج.م</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* System Integration Highlights */}
      <section className="bg-slate-100 py-14 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <Smartphone className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">تطبيق الموبايل للسائقين</h3>
            <p className="text-sm text-slate-500">حجز فوري، ملاحة لأقرب جراج، وتذكرة QR Code للدخول السريع.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <Shield className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">نظام البوابات (Desktop)</h3>
            <p className="text-sm text-slate-500">التعرف التلقائي على لوحات السيارات (ANPR) وإدارة عمليات الكاشير.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <Clock className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">مزامنة سحابية للمالك</h3>
            <p className="text-sm text-slate-500">متابعة الأرباح، تعديل الأسعار، وإدارة الاشتراكات من أي مكان عبر الويب.</p>
          </div>
        </div>
      </section>

      {/* Subscriptions Section */}
      <section id="subscriptions" className="bg-white py-16 border-y border-slate-200 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">الباقات والاشتراكات الشهرية</h2>
            <p className="text-slate-500 mt-2">مخصصة للموظفين، السكان، والشركات لضمان مكان ثابت طوال الشهر</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div key={idx} className={`rounded-2xl p-6 relative transition ${plan.popular ? 'border-2 border-blue-600 shadow-md' : 'border border-slate-200 hover:shadow-lg'}`}>
                {plan.popular && (
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full absolute -top-3 left-6">
                    الأكثر طلباً
                  </span>
                )}
                <h3 className="text-xl font-bold">{plan.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{plan.desc}</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-blue-600">{plan.price}</span>
                  <span className="text-slate-500"> جنيه / شهرياً</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 mb-6">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setSelectedPlan(plan.title)}
                  className={`w-full font-bold py-2.5 rounded-xl transition ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800'}`}
                >
                  طلب اشتراك
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-16 max-w-5xl mx-auto px-4 text-center">
        <div className="bg-slate-900 text-white rounded-3xl p-10 md:p-14">
          <Smartphone className="w-12 h-12 text-blue-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold">هل تبحث عن ركنة سريعة الآن؟</h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto">
            حمّل تطبيق SmartPark على هاتفك واحجز مكانك في ثوانٍ، وتابع الوقت المتبقي وافتح البوابة بالـ QR Code.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <button onClick={() => alert('رابط تحميل نسخة Android APK')} className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition">
              Google Play
            </button>
            <button onClick={() => alert('رابط تحميل نسخة iOS')} className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition">
              App Store
            </button>
          </div>
        </div>
      </section>

      {/* Subscription Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">طلب اشتراك: {selectedPlan}</h3>
              <button onClick={() => setSelectedPlan(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">الاسم بالكامل أو اسم الشركة</label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="مثال: محمد أحمد"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">اختر الجراج</label>
                <select
                  value={formData.garageName}
                  onChange={(e) => setFormData({ ...formData, garageName: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                >
                  {garages.map(g => (
                    <option key={g.id} value={g.name}>{g.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">رقم لوحة السيارة</label>
                <input
                  type="text"
                  required
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                  placeholder="مثال: أ ب ج 1234"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">رقم الهاتف</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="010xxxxxxxx"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg">
                تأكيد إرسال الطلب
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
