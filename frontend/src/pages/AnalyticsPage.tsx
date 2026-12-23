import React from 'react';
import { TrendingUp, Clock, Flame } from 'lucide-react';

const CATEGORY_SHARE = [
  { name: 'Pizza', percent: 38, color: 'bg-sedap-green' },
  { name: 'Burgers', percent: 26, color: 'bg-amber-400' },
  { name: 'Pasta', percent: 18, color: 'bg-indigo-500' },
  { name: 'Salads & Drinks', percent: 18, color: 'bg-rose-400' }
];

const PEAK_HOURS = [
  { hour: '12:00', value: 45 },
  { hour: '14:00', value: 68 },
  { hour: '16:00', value: 35 },
  { hour: '18:00', value: 82 },
  { hour: '20:00', value: 96 },
  { hour: '22:00', value: 58 }
];

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold text-sedap-dark">Analytics</h2>
        <p className="text-sm text-slate-500">Sales performance, category share, and peak hours</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Share */}
        <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-sedap-dark">Revenue by Category</h3>
              <p className="text-xs text-slate-400">Share of total restaurant sales</p>
            </div>
            <div className="p-2.5 rounded-xl bg-sedap-greenLight text-sedap-green">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-4">
            {CATEGORY_SHARE.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-700">{cat.name}</span>
                  <span className="font-bold text-sedap-dark">{cat.percent}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${cat.color} rounded-full transition-all duration-700`}
                    style={{ width: `${cat.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours */}
        <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-sedap-dark">Peak Order Hours</h3>
              <p className="text-xs text-slate-400">Busiest times of the day</p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          <div className="h-48 flex items-end justify-between gap-4 pt-4">
            {PEAK_HOURS.map((slot) => (
              <div key={slot.hour} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition">
                  {slot.value}%
                </span>
                <div className="w-full max-w-[38px] h-36 bg-slate-100 rounded-xl flex items-end overflow-hidden">
                  <div
                    className="w-full bg-amber-400 group-hover:bg-sedap-green rounded-xl transition-all duration-300"
                    style={{ height: `${slot.value}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{slot.hour}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Insight Banner */}
      <div className="bg-gradient-to-r from-sedap-green to-emerald-600 rounded-2xl p-6 text-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <Flame className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Weekend Rush Insight</h3>
            <p className="text-sm text-white/85">
              Friday and Saturday evenings (18:00–21:00) generate 46% of weekly orders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
