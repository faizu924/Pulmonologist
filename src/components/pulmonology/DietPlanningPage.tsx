import React, { useState } from 'react';
import {
  Utensils,
  Scale,
  Flame,
  Droplets,
  Printer,
  Download,
  Lightbulb,
  Ban,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { SharedPatientShell } from './SharedPatientShell';

const WEEKLY_MEALS = [
  {
    day: 'Mon',
    breakfast: 'Oats with fruits + Low-fat milk',
    midMorning: 'Fresh fruits (Apple)',
    lunch: 'Brown rice + Steamed vegetables',
    snacks: 'Green tea + Nuts',
    dinner: 'Vegetable soup + Roti',
  },
  {
    day: 'Tue',
    breakfast: 'Boiled eggs + Whole grain toast',
    midMorning: 'Seasonal fruits (Orange)',
    lunch: 'Dal + Rice + Salad',
    snacks: 'Sprouts Salad',
    dinner: 'Grilled Chicken + Veggies',
  },
  {
    day: 'Wed',
    breakfast: 'Idli + Sambar',
    midMorning: 'Fruit Bowl (Berries)',
    lunch: 'Quinoa + Veg Curry',
    snacks: 'Buttermilk',
    dinner: 'Fish + Steamed Vegetables',
  },
  {
    day: 'Thu',
    breakfast: 'Smoothie (Banana + Milk)',
    midMorning: 'Apple Slices',
    lunch: 'Rice + Lentils + Salad',
    snacks: 'Roasted Chana',
    dinner: 'Veg Khichdi',
  },
  {
    day: 'Fri',
    breakfast: 'Dosa + Chutney',
    midMorning: 'Pomegranate',
    lunch: 'Roti + Mixed Veg',
    snacks: 'Lassi (Low Fat)',
    dinner: 'Paneer + Salad',
  },
  {
    day: 'Sat',
    breakfast: 'Poha + Nuts',
    midMorning: 'Orange',
    lunch: 'Rice + Dal + Greens',
    snacks: 'Fruit Yogurt',
    dinner: 'Veg Soup + Roti',
  },
  {
    day: 'Sun',
    breakfast: 'Upma + Vegetables',
    midMorning: 'Kiwi',
    lunch: 'Roti + Sabzi',
    snacks: 'Almonds',
    dinner: 'Lentil Soup',
  },
];

const NUTRITION_DONUT = [
  { name: 'Carbs', value: 50, color: '#0284c7' },
  { name: 'Protein', value: 20, color: '#10b981' },
  { name: 'Fats', value: 20, color: '#f59e0b' },
  { name: 'Fiber', value: 10, color: '#8b5cf6' },
];

interface DietPlanningPageProps {
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onStartConsultation: () => void;
}

export const DietPlanningPage: React.FC<DietPlanningPageProps> = ({
  selectedPatientId,
  onSelectPatient,
  onStartConsultation,
}) => {
  const [waterLiters, setWaterLiters] = useState(1.5);

  const statCards = [
    {
      label: 'BMI',
      value: '24.8 (Normal)',
      icon: <Scale className="h-5 w-5 text-blue-600" />,
      bg: 'bg-blue-50/80 border-blue-100',
      iconBg: 'bg-blue-100',
    },
    {
      label: 'Weight',
      value: '68 kg',
      icon: <Utensils className="h-5 w-5 text-emerald-600" />,
      bg: 'bg-emerald-50/80 border-emerald-100',
      iconBg: 'bg-emerald-100',
    },
    {
      label: 'Height',
      value: '170 cm',
      icon: <Scale className="h-5 w-5 text-purple-600" />,
      bg: 'bg-purple-50/80 border-purple-100',
      iconBg: 'bg-purple-100',
    },
    {
      label: 'Daily Calorie Target',
      value: '~ 1,800 kcal',
      icon: <Flame className="h-5 w-5 text-rose-600" />,
      bg: 'bg-rose-50/80 border-rose-100',
      iconBg: 'bg-rose-100',
    },
  ];

  return (
    <SharedPatientShell
      title="Pulmonology Diet Planning"
      subtitle="Respiratory Care Diet, 7-day meal planner, macro nutrition & hydration"
      selectedPatientId={selectedPatientId}
      onSelectPatient={onSelectPatient}
      onStartConsultation={onStartConsultation}
      statCards={statCards}
    >
      {() => (
        <div className="space-y-4">
          {/* Upper Row: Weekly Meal Plan (8 cols) + Nutrition Summary & Hydration (4 cols) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-8 rounded-2xl bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-800">
                  Weekly Meal Plan
                </h3>
                <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  7 Days
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400">
                      <th className="py-2 font-semibold">Day</th>
                      <th className="py-2 font-semibold">Breakfast</th>
                      <th className="py-2 font-semibold">Mid-Morning</th>
                      <th className="py-2 font-semibold">Lunch</th>
                      <th className="py-2 font-semibold">Evening Snacks</th>
                      <th className="py-2 font-semibold">Dinner</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {WEEKLY_MEALS.map((row) => (
                      <tr key={row.day} className="hover:bg-slate-50/70">
                        <td className="py-2.5 font-bold text-slate-800">
                          {row.day}
                        </td>
                        <td className="py-2.5 text-slate-600">{row.breakfast}</td>
                        <td className="py-2.5 text-slate-600">{row.midMorning}</td>
                        <td className="py-2.5 text-slate-600">{row.lunch}</td>
                        <td className="py-2.5 text-slate-600">{row.snacks}</td>
                        <td className="py-2.5 text-slate-600">{row.dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="xl:col-span-4 space-y-4">
              {/* Nutrition Summary Donut */}
              <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
                <div className="text-xs font-bold text-slate-800 mb-2">
                  Nutrition Summary
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-32 w-32 relative shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={NUTRITION_DONUT}
                          innerRadius={36}
                          outerRadius={54}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {NUTRITION_DONUT.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xs font-extrabold text-slate-800">
                        1,800
                      </span>
                      <span className="text-[9px] text-slate-400">
                        kcal / day
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs flex-1">
                    {NUTRITION_DONUT.map((n) => (
                      <div
                        key={n.name}
                        className="flex items-center justify-between"
                      >
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: n.color }}
                          />
                          {n.name}
                        </span>
                        <span className="font-bold text-slate-800">
                          {n.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hydration Tracker */}
              <div className="rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Droplets className="h-4 w-4 text-sky-500" />
                    <span>Hydration Tracker</span>
                  </span>
                  <span className="text-xs font-bold text-sky-600">
                    {waterLiters.toFixed(1)} Ltr
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Daily Goal: <span className="font-bold text-slate-700">2.5 Ltr</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all"
                    style={{ width: `${Math.min(100, (waterLiters / 2.5) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-end gap-2 text-[11px]">
                  <button
                    onClick={() =>
                      setWaterLiters((w) => Math.max(0, Number((w - 0.25).toFixed(2))))
                    }
                    className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold cursor-pointer"
                  >
                    -250ml
                  </button>
                  <button
                    onClick={() =>
                      setWaterLiters((w) => Math.min(2.5, Number((w + 0.25).toFixed(2))))
                    }
                    className="rounded-lg bg-sky-50 px-2.5 py-1 font-bold text-sky-700 cursor-pointer"
                  >
                    +250ml
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Recommended Foods | Dietary Restrictions | Dietitian Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100">
              <div className="text-xs font-bold text-slate-800 mb-3">
                Recommended Foods
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[11px]">
                {[
                  { name: 'Fruits', sub: 'Apple, Berry', emoji: '🍎', bg: 'bg-rose-50' },
                  { name: 'Vegetables', sub: 'Greens, Carrot', emoji: '🥦', bg: 'bg-emerald-50' },
                  { name: 'Whole Grains', sub: 'Oats, Brown Rice', emoji: '🌾', bg: 'bg-amber-50' },
                  { name: 'Lean Protein', sub: 'Egg, Fish', emoji: '🥚', bg: 'bg-sky-50' },
                  { name: 'Healthy Fats', sub: 'Nuts, Seeds', emoji: '🥜', bg: 'bg-orange-50' },
                ].map((f) => (
                  <div key={f.name} className={`rounded-xl p-2.5 ${f.bg}`}>
                    <div className="text-xl">{f.emoji}</div>
                    <div className="mt-1 font-bold text-slate-800">{f.name}</div>
                    <div className="text-[10px] text-slate-500">{f.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Ban className="h-3.5 w-3.5 text-rose-500" />
                <span>Dietary Restrictions</span>
              </div>
              <ul className="space-y-1 text-[11px] text-slate-600">
                <li>• Avoid high salt foods</li>
                <li>• Limit processed foods</li>
                <li>• Reduce deep-fried items</li>
                <li>• Avoid sugary drinks</li>
              </ul>
            </div>

            <div className="lg:col-span-3 rounded-2xl bg-white p-4 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2">
              <div className="text-xs font-bold text-slate-800">
                Dietitian Notes
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Maintain balanced diet, stay hydrated and avoid smoking. Follow
                the diet plan regularly.
              </p>
              <div className="text-[11px] font-bold text-slate-700">
                – Dr. Anitha Sharma
                <span className="block font-normal text-slate-400">
                  Clinical Dietitian
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Tip Banner + Download / Print */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50/80 border border-emerald-100 px-4 py-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-900 font-medium">
              <Lightbulb className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                Tip: Drink plenty of water and include fresh fruits and
                vegetables in your daily diet for better lung health.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-50 px-3 py-1.5 font-semibold text-sky-700 ring-1 ring-sky-200 hover:bg-sky-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Diet Plan</span>
              </button>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </SharedPatientShell>
  );
};
