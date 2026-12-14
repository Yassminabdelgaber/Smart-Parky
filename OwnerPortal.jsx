import React, { useState } from 'react';
import { DollarSign, Car, Users, Activity, Check, XCircle, RefreshCw } from 'lucide-react';
import { recentGateLogs } from '../data/mockData';

export default function OwnerPortal({ garages, onUpdatePrice, onSimulateGate, subscriptions, onUpdateSubStatus }) {
  const [editingId, setEditingId] = useState(null);
  const [newPrice, setNewPrice] = useState('');

  const totalRevenue = garages.reduce((sum, g) => sum + g.todayRevenue, 0);
  const totalSpots = garages.reduce((sum, g) => sum + g.total, 0);
  const totalAvailable = garages.reduce((sum, g) => sum + g.available, 0);
  const occupiedSpots = totalSpots - totalAvailable;

  const startEditPrice = (garage) => {
    setEditingId(garage.id);
    setNewPrice(garage.price);
  };

  const savePrice = (id) => {
    const parsed = Number(newPrice);
    if (parsed > 0) {
      onUpdatePrice(id, parsed);
    }
    setEditingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">بوابة متابعة المالك السحابية (Owner Portal)</h1>
          <p className="text-slate-500 text-sm mt-1">مراقبة حية للإيرادات، التحكم في الأسعار، ومزامنة بيانات البوابات وتطبيق الموبايل</p>
        </div>
        <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          متصل بالسحابة (Cloud Sync Active)
        </span>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 font-semibold">إيرادات اليوم</span>
            <DollarSign className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{totalRevenue.toLocaleString()} <span className="text-sm font-normal text-slate-500">ج.م</span></p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 font-semibold">السيارات الموجودة حالياً</span>
            <Car className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{occupiedSpots} <span className="text-sm font-normal text-slate-500">/ {totalSpots}</span></p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 font-semibold">الاشتراكات النشطة</span>
            <Users className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">
            {subscriptions.filter(s => s.status === 'مفعّل').length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 font-semibold">نسبة الإشغال الكلية</span>
            <Activity className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{Math.round((occupiedSpots / totalSpots) * 100)}%</p>
        </div>
      </div>

      {/* Garages Remote Management */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-8 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-bold text-lg text-slate-900">إدارة الفروع والتسعير عن بُعد</h2>
          <span className="text-xs text-slate-400">أي تعديل في السعر ينعكس فوراً في التطبيق والموقع</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-50 text-slate-600 font-semibold">
              <tr>
                <th className="py-3 px-6">اسم الجراج</th>
                <th className="py-3 px-6">حالة البوابة (Desktop)</th>
                <th className="py-3 px-6">الأماكن المتاحة</th>
                <th className="py-3 px-6">إيراد اليوم</th>
                <th className="py-3 px-6">سعر الساعة</th>
                <th className="py-3 px-6">محاكاة البوابة (للمناقشة)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {garages.map((g) => (
                <tr key={g.id} className="hover:bg-slate-50/60">
                  <td className="py-4 px-6 font-bold text-slate-800">{g.name}</td>
                  <td className="py-4 px-6 text-emerald-600 font-semibold">{g.gateStatus}</td>
                  <td className="py-4 px-6">
                    <span className="font-bold text-blue-600">{g.available}</span> / {g.total}
                  </td>
                  <td className="py-4 px-6 font-bold">{g.todayRevenue.toLocaleString()} ج.م</td>
                  <td className="py-4 px-6">
                    {editingId === g.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          className="w-20 border border-blue-400 rounded px-2 py-1"
                        />
                        <button onClick={() => savePrice(g.id)} className="bg-blue-600 text-white px-2.5 py-1 rounded text-xs font-bold">
                          حفظ
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="font-bold">{g.price} ج.م</span>
                        <button onClick={() => startEditPrice(g)} className="text-blue-600 hover:underline text-xs font-semibold">
                          تعديل
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onSimulateGate(g.id, 'in')}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-1 rounded text-xs font-semibold"
                      >
                        + دخول سيارة
                      </button>
                      <button
                        onClick={() => onSimulateGate(g.id, 'out')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded text-xs font-semibold"
                      >
                        - خروج سيارة
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Two Columns: Subscriptions & Live Gate Logs */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Monthly Subscriptions Management */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-lg text-slate-900 mb-4">طلبات الاشتراكات الشهرية</h2>
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <div key={sub.id} className="border border-slate-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{sub.customerName}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      sub.status === 'مفعّل' ? 'bg-emerald-100 text-emerald-700' :
                      sub.status === 'مرفوض' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{sub.plan} • {sub.garageName}</p>
                  <p className="text-xs text-slate-500">اللوحة: <span className="font-semibold text-slate-700">{sub.plateNumber}</span> | هاتف: {sub.phone}</p>
                </div>

                {sub.status === 'قيد المراجعة' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => onUpdateSubStatus(sub.id, 'مفعّل')}
                      className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      <Check className="w-3.5 h-3.5" /> قبول
                    </button>
                    <button
                      onClick={() => onUpdateSubStatus(sub.id, 'مرفوض')}
                      className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      <XCircle className="w-3.5 h-3.5" /> رفض
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Live Gate Activity Feed */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg text-slate-900">سجل حركة البوابات اللحظي</h2>
            <RefreshCw className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            {recentGateLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 text-sm">
                <div>
                  <p className="font-bold text-slate-800">لوحة: {log.plate}</p>
                  <p className="text-xs text-slate-500">{log.garage} • <span className="text-blue-600">{log.source}</span></p>
                </div>
                <div className="text-left">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${log.action.includes('دخول') ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {log.action}
                  </span>
                  <p className="text-xs text-slate-400 mt-1">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
