'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Scale, Flame, Droplet, Smile } from 'lucide-react';
import { useToolUi } from '@/lib/tool-ui-i18n';

// ==========================================
// 31. BMI CALCULATOR
// ==========================================
export function BMICalculator() {
  const { tr } = useToolUi();
  const [metric, setMetric] = useState(true);
  const [weight, setWeight] = useState(70); // kg or lbs
  const [height, setHeight] = useState(175); // cm or inches
  const [bmi, setBmi] = useState(0);
  const [status, setStatus] = useState('');

  const calculate = () => {
    let bmiValue = 0;
    if (metric) {
      const heightMeters = height / 100;
      if (heightMeters <= 0) return;
      bmiValue = weight / (heightMeters * heightMeters);
    } else {
      if (height <= 0) return;
      bmiValue = (weight / (height * height)) * 703;
    }

    const roundedBmi = Math.round(bmiValue * 10) / 10;
    setBmi(roundedBmi);

    let s = '';
    if (roundedBmi < 18.5) s = 'Underweight';
    else if (roundedBmi < 25) s = 'Healthy Weight';
    else if (roundedBmi < 30) s = 'Overweight';
    else s = 'Obese';
    setStatus(s);
  };

  useEffect(() => {
    calculate();
  }, [weight, height, metric]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div className="flex gap-2 mb-2">
          <button onClick={() => { setMetric(true); setWeight(70); setHeight(175); }} className={`px-3 py-1 rounded text-xs font-bold ${metric ? 'bg-[#1a3c5e] text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>{tr('Metric (cm/kg)')}</button>
          <button onClick={() => { setMetric(false); setWeight(150); setHeight(68); }} className={`px-3 py-1 rounded text-xs font-bold ${!metric ? 'bg-[#1a3c5e] text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>{tr('Imperial (in/lb)')}</button>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Weight')} ({metric ? 'kg' : 'lbs'})</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Height')} ({metric ? 'cm' : 'in'})</label>
          <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4 text-center">
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('BMI Score')}</span>
          <div className="text-3xl font-extrabold text-white mt-1">{bmi}</div>
        </div>
        <div className="h-px bg-white/10 my-1"></div>
        <div>
          <span className="text-xs font-bold text-white/80 uppercase font-semibold">{tr('Classification')}</span>
          <div className={`text-lg font-bold mt-1 ${status === 'Healthy Weight' ? 'text-green-300' : 'text-orange-300'}`}>{tr(status)}</div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 32. CALORIE CALCULATOR (TDEE)
// ==========================================
export function CalorieCalculatorTDEE() {
  const { tr, fmtNumber } = useToolUi();
  const [metric, setMetric] = useState(true);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('male');

  // Metric inputs
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(175);

  // Imperial inputs
  const [weightLbs, setWeightLbs] = useState(154);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);

  const [activity, setActivity] = useState(1.375);
  const [bmr, setBmr] = useState(0);
  const [tdee, setTdee] = useState(0);

  const FEMALE_FLOOR = 1200;
  const MALE_FLOOR = 1500;
  const calorieFloor = gender === 'male' ? MALE_FLOOR : FEMALE_FLOOR;

  const calculate = () => {
    // Convert to metric if in Imperial mode
    const wKg = metric ? weightKg : weightLbs / 2.20462;
    const hCm = metric ? heightCm : ((heightFt * 12) + heightIn) * 2.54;

    if (wKg <= 0 || hCm <= 0 || age <= 0) return;

    // Mifflin-St Jeor
    let bmrVal = 10 * wKg + 6.25 * hCm - 5 * age + (gender === 'male' ? 5 : -161);
    setBmr(Math.round(bmrVal));
    setTdee(Math.round(bmrVal * activity));
  };

  useEffect(() => { calculate(); }, [age, gender, weightKg, heightCm, weightLbs, heightFt, heightIn, activity, metric]);

  const goalCards = [
    { label: 'Maintain Weight', delta: 0, color: 'bg-blue-500/20 border-blue-400/30 text-blue-300' },
    { label: 'Mild Loss (−0.25 kg/wk)', delta: -250, color: 'bg-green-500/20 border-green-400/30 text-green-300' },
    { label: 'Cut (−0.5 kg/wk)', delta: -500, color: 'bg-orange-500/20 border-orange-400/30 text-orange-300' },
    { label: 'Extreme Cut (−1 kg/wk)', delta: -1000, color: 'bg-red-500/20 border-red-400/30 text-red-300' },
  ];

  const bmrPct = tdee > 0 ? Math.round((bmr / tdee) * 100) : 70;
  const activePct = 100 - bmrPct;

  return (
    <div className="space-y-6 text-sm">
      {/* Unit Toggle */}
      <div className="flex gap-2">
        <button onClick={() => setMetric(true)} className={`px-3 py-1 rounded text-xs font-bold ${metric ? 'bg-[#1a3c5e] text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>{tr('Metric (cm/kg)')}</button>
        <button onClick={() => setMetric(false)} className={`px-3 py-1 rounded text-xs font-bold ${!metric ? 'bg-[#1a3c5e] text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>{tr('Imperial (in/lb)')}</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Age')} (1–120)</label>
              <input type="number" value={age} min={1} max={120} onChange={(e) => setAge(Math.min(120, Math.max(1, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Gender')}</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm">
                <option value="male">{tr('Male')}</option>
                <option value="female">{tr('Female')}</option>
              </select>
            </div>
          </div>

          {metric ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Weight (kg)')}</label>
                <input type="number" value={weightKg} min={1} max={500} onChange={(e) => setWeightKg(Math.min(500, Math.max(1, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Height (cm)')}</label>
                <input type="number" value={heightCm} min={30} max={300} onChange={(e) => setHeightCm(Math.min(300, Math.max(30, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Weight (lbs)')}</label>
                <input type="number" value={weightLbs} min={1} max={1000} onChange={(e) => setWeightLbs(Math.min(1000, Math.max(1, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Feet')} (1–8)</label>
                <input type="number" value={heightFt} min={1} max={8} onChange={(e) => setHeightFt(Math.min(8, Math.max(1, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Inches')} (0–11)</label>
                <input type="number" value={heightIn} min={0} max={11} onChange={(e) => setHeightIn(Math.min(11, Math.max(0, Number(e.target.value))))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Activity Level')}</label>
            <select value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm">
              <option value={1.2}>{tr('Sedentary (Little or no exercise)')}</option>
              <option value={1.375}>{tr('Lightly Active (Exercise 1-3 days/week)')}</option>
              <option value={1.55}>{tr('Moderately Active (Exercise 3-5 days/week)')}</option>
              <option value={1.725}>{tr('Very Active (Exercise 6-7 days/week)')}</option>
              <option value={1.9}>{tr('Extra Active (Hard exercise/physical job)')}</option>
            </select>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-[#1a3c5e] text-white p-5 rounded-xl flex flex-col gap-4">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest opacity-80">{tr('Basal Metabolic Rate (BMR)')}</span>
            <div className="text-2xl font-bold mt-1">{fmtNumber(bmr)} kcal</div>
          </div>
          <div className="h-px bg-white/10" />
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest opacity-80">{tr('Active Burn (TDEE)')}</span>
            <div className="text-3xl font-extrabold text-[#f97316] mt-1">{fmtNumber(tdee)} kcal</div>
          </div>

          {/* Visual Calorie Meter */}
          {tdee > 0 && (
            <div className="space-y-1.5 mt-1">
              <div className="flex rounded-full overflow-hidden h-4 w-full">
                <div className="bg-blue-400 flex items-center justify-center text-[9px] font-bold text-white" style={{ width: `${bmrPct}%` }}>{bmrPct}%</div>
                <div className="bg-green-400 flex items-center justify-center text-[9px] font-bold text-white" style={{ width: `${activePct}%` }}>{activePct}%</div>
              </div>
              <div className="flex justify-between text-[10px] opacity-70">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />{tr('Base Metabolic Rate')}: {fmtNumber(bmr)} kcal</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" />{tr('Activity Burn')}: {fmtNumber(tdee - bmr)} kcal</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Calorie Goal Cards */}
      {tdee > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider mb-3 text-gray-500 dark:text-gray-400">{tr('Calorie Goal Targets')}</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {goalCards.map(({ label, delta, color }) => {
              const raw = tdee + delta;
              const floored = raw < calorieFloor;
              const display = Math.max(raw, calorieFloor);
              const isExtreme = delta === -1000 && floored;

              return (
                <div key={label} className={`border rounded-xl p-3 text-center space-y-1 ${color}`}>
                  <div className="text-[10px] font-bold uppercase opacity-80 leading-tight">{tr(label)}</div>
                  <div className="text-xl font-extrabold">{fmtNumber(display)}</div>
                  <div className="text-[10px] opacity-70">kcal / {tr('Days')}</div>
                  {floored && (
                    <div className="text-[9px] font-semibold text-yellow-300 leading-tight">{tr('Min. recommended intake')}</div>
                  )}
                  {isExtreme && (
                    <div className="text-[9px] text-yellow-200 leading-tight mt-1">{tr('Consult a healthcare professional before following an extreme deficit.')}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


// ==========================================
// 33. BODY FAT PERCENTAGE CALCULATOR
// ==========================================
export function BodyFatPercentageCalculator() {
  const { tr } = useToolUi();
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(175); // cm
  const [waist, setWaist] = useState(85); // cm
  const [neck, setNeck] = useState(38); // cm
  const [hip, setHip] = useState(95); // cm (for females only)
  const [bodyFat, setBodyFat] = useState(0);

  const calculate = () => {
    let bf = 0;
    // US Navy equations
    if (gender === 'male') {
      if (waist - neck <= 0) return;
      bf = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
    } else {
      if (waist + hip - neck <= 0) return;
      bf = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387;
    }

    setBodyFat(Math.max(2, Math.min(60, Math.round(bf * 10) / 10)));
  };

  useEffect(() => {
    calculate();
  }, [gender, height, waist, neck, hip]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Gender')}</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm">
              <option value="male">{tr('Male')}</option>
              <option value="female">{tr('Female')}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Height (cm)')}</label>
            <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-2">{tr('Waist (cm)')}</label>
            <input type="number" value={waist} onChange={(e) => setWaist(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-xs" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-2">{tr('Neck (cm)')}</label>
            <input type="number" value={neck} onChange={(e) => setNeck(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-xs" />
          </div>
          {gender === 'female' && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-2">{tr('Hip (cm)')}</label>
              <input type="number" value={hip} onChange={(e) => setHip(Number(e.target.value))} className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-xs" />
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4 text-center">
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('Estimated Body Fat')}</span>
          <div className="text-3xl font-extrabold text-white mt-1">{bodyFat}%</div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 34. PREGNANCY DUE DATE CALCULATOR
// ==========================================
export function PregnancyDueDateCalculator() {
  const { tr, fmtDate } = useToolUi();
  const [lmp, setLmp] = useState('2026-01-01');
  const [cycleLength, setCycleLength] = useState(28);
  const [dueDate, setDueDate] = useState('');
  const [conception, setConception] = useState('');
  const [week, setWeek] = useState(0);

  const calculate = () => {
    const lmpDate = new Date(lmp);
    if (isNaN(lmpDate.getTime())) return;

    // Naegele's rule: add 280 days + adjust based on cycle length relative to 28 days
    const daysToAdd = 280 + (cycleLength - 28);
    const due = new Date(lmpDate.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    const conc = new Date(lmpDate.getTime() + (cycleLength - 14) * 24 * 60 * 60 * 1000);

    const today = new Date();
    const diffMs = today.getTime() - lmpDate.getTime();
    const elapsedWeeks = Math.max(0, Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000)));

    setDueDate(fmtDate(due, { year: 'numeric', month: 'long', day: 'numeric' }));
    setConception(fmtDate(conc, { year: 'numeric', month: 'long', day: 'numeric' }));
    setWeek(elapsedWeeks);
  };

  useEffect(() => {
    calculate();
  }, [lmp, cycleLength]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('First Day of Last Period (LMP)')}</label>
          <input type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm focus:outline-none" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Cycle Length (days)')}</label>
          <input type="number" value={cycleLength} onChange={(e) => setCycleLength(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4">
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('Estimated Due Date')}</span>
          <div className="text-2xl font-bold text-[#f97316] mt-1">{dueDate}</div>
        </div>
        <div className="h-px bg-white/10 my-1"></div>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="opacity-80">{tr('Conception (est):')}</span>
            <div className="font-bold text-white mt-0.5">{conception}</div>
          </div>
          <div>
            <span className="opacity-80">{tr('Current Week:')}</span>
            <div className="font-bold text-blue-300 mt-0.5">{week}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 35. OVULATION CALCULATOR
// ==========================================
export function OvulationCalculator() {
  const { tr, fmtDate } = useToolUi();
  const [lmp, setLmp] = useState('2026-01-01');
  const [cycle, setCycle] = useState(28);
  const [ovulation, setOvulation] = useState('');
  const [windowStart, setWindowStart] = useState('');
  const [windowEnd, setWindowEnd] = useState('');

  const calculate = () => {
    const lmpDate = new Date(lmp);
    if (isNaN(lmpDate.getTime())) return;

    // Ovulation is roughly cycle - 14 days after LMP
    const daysToOvulation = cycle - 14;
    const ovDate = new Date(lmpDate.getTime() + daysToOvulation * 24 * 60 * 60 * 1000);
    
    // Fertile window starts 5 days before ovulation
    const start = new Date(ovDate.getTime() - 5 * 24 * 60 * 60 * 1000);
    const end = new Date(ovDate.getTime() + 1 * 24 * 60 * 60 * 1000); // 1 day after

    const fmt = { month: 'short' as const, day: 'numeric' as const, year: 'numeric' as const };
    setOvulation(fmtDate(ovDate, fmt));
    setWindowStart(fmtDate(start, fmt));
    setWindowEnd(fmtDate(end, fmt));
  };

  useEffect(() => {
    calculate();
  }, [lmp, cycle]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('First Day of Last Period (LMP)')}</label>
          <input type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm focus:outline-none" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Cycle Duration (days)')}</label>
          <input type="number" value={cycle} onChange={(e) => setCycle(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4 text-center">
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('Ovulation Day (est)')}</span>
          <div className="text-2xl font-bold text-[#f97316] mt-1">{ovulation}</div>
        </div>
        <div className="h-px bg-white/10 my-1"></div>
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('Most Fertile Window')}</span>
          <div className="text-sm font-semibold text-white mt-1">
            {windowStart} — {windowEnd}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 36. WATER INTAKE CALCULATOR
// ==========================================
export function WaterIntakeCalculator() {
  const { tr } = useToolUi();
  const [weight, setWeight] = useState(70); // kg
  const [exercise, setExercise] = useState(30); // minutes/day
  const [targetOz, setTargetOz] = useState(0);
  const [targetL, setTargetL] = useState(0);

  const calculate = () => {
    // 0.5 oz of water per lb of body weight + 12 oz per 30 min of exercise
    const weightLbs = weight * 2.20462;
    const baseOz = weightLbs * 0.5;
    const exerciseOz = (exercise / 30) * 12;
    const totalOz = baseOz + exerciseOz;

    setTargetOz(Math.round(totalOz));
    setTargetL(Math.round((totalOz * 0.0295735) * 10) / 10);
  };

  useEffect(() => {
    calculate();
  }, [weight, exercise]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Weight (kg)')}</label>
          <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Daily Exercise (minutes)')}</label>
          <input type="number" value={exercise} onChange={(e) => setExercise(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4 text-center">
        <div>
          <span className="text-xs font-bold text-white/80 uppercase">{tr('Recommended Daily Hydration')}</span>
          <div className="text-3xl font-extrabold text-white mt-1">{targetL} {tr('Liters')}</div>
          <span className="text-[10px] text-white/70 block mt-1">({targetOz} Fluid Ounces)</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 37. IDEAL WEIGHT CALCULATOR
// ==========================================
export function IdealWeightCalculator() {
  const { tr } = useToolUi();
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(175); // cm
  const [devine, setDevine] = useState(0);
  const [robinson, setRobinson] = useState(0);

  const calculate = () => {
    const heightInches = height / 2.54;
    const inchesOver5Feet = Math.max(0, heightInches - 60);

    let dev = 0;
    let rob = 0;

    if (gender === 'male') {
      dev = 50.0 + 2.3 * inchesOver5Feet;
      rob = 52.0 + 1.9 * inchesOver5Feet;
    } else {
      dev = 45.5 + 2.3 * inchesOver5Feet;
      rob = 49.0 + 1.7 * inchesOver5Feet;
    }

    setDevine(Math.round(dev * 10) / 10);
    setRobinson(Math.round(rob * 10) / 10);
  };

  useEffect(() => {
    calculate();
  }, [gender, height]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Gender')}</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm">
            <option value="male">{tr('Male')}</option>
            <option value="female">{tr('Female')}</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Height (cm)')}</label>
          <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-4 text-center">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] text-white/80 block uppercase">Devine Formula</span>
            <span className="text-2xl font-extrabold text-white block mt-1">{devine} kg</span>
          </div>
          <div>
            <span className="text-[10px] text-white/80 block uppercase">Robinson Formula</span>
            <span className="text-2xl font-extrabold text-white block mt-1">{robinson} kg</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 38. MACRONUTRIENT CALCULATOR
// ==========================================
export function MacronutrientCalculator() {
  const { tr } = useToolUi();
  const [calories, setCalories] = useState(2000);
  const [dietType, setDietType] = useState('balanced');
  const [protein, setProtein] = useState(0);
  const [carbs, setCarbs] = useState(0);
  const [fat, setFat] = useState(0);

  const calculate = () => {
    let pRatio = 0.3;
    let cRatio = 0.4;
    let fRatio = 0.3;

    if (dietType === 'lowcarb') {
      pRatio = 0.35;
      cRatio = 0.25;
      fRatio = 0.4;
    } else if (dietType === 'keto') {
      pRatio = 0.2;
      cRatio = 0.05;
      fRatio = 0.75;
    } else if (dietType === 'highprotein') {
      pRatio = 0.4;
      cRatio = 0.35;
      fRatio = 0.25;
    }

    setProtein(Math.round((calories * pRatio) / 4));
    setCarbs(Math.round((calories * cRatio) / 4));
    setFat(Math.round((calories * fRatio) / 9));
  };

  useEffect(() => {
    calculate();
  }, [calories, dietType]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Daily Calorie Target (kcal)')}</label>
          <input type="number" value={calories} onChange={(e) => setCalories(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Diet Goal Profile')}</label>
          <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm">
            <option value="balanced">{tr('Balanced')} (40/30/30)</option>
            <option value="lowcarb">{tr('Low Carb')} (25/35/40)</option>
            <option value="keto">Keto (5/20/75)</option>
            <option value="highprotein">{tr('High Protein')} (35/40/25)</option>
          </select>
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-6 rounded-xl flex flex-col justify-center gap-3">
        <h4 className="font-bold text-white/90 uppercase text-xs text-center mb-1">{tr('Daily Gram Splits')}</h4>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-white/10 rounded-lg p-2 border border-white/5">
            <span className="font-mono font-bold text-white block">{protein} g</span>
            <span className="text-[10px] text-white/70 block mt-0.5">{tr('Protein')}</span>
          </div>
          <div className="bg-white/10 rounded-lg p-2 border border-white/5">
            <span className="font-mono font-bold text-white block">{carbs} g</span>
            <span className="text-[10px] text-white/70 block mt-0.5">{tr('Carbs')}</span>
          </div>
          <div className="bg-white/10 rounded-lg p-2 border border-white/5">
            <span className="font-mono font-bold text-white block">{fat} g</span>
            <span className="text-[10px] text-white/70 block mt-0.5">{tr('Fat')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 39. RUNNING PACE CALCULATOR
// ==========================================
export function RunningPaceCalculator() {
  const { tr } = useToolUi();
  const [distance, setDistance] = useState(5.0); // km or miles
  const [timeH, setTimeH] = useState(0);
  const [timeM, setTimeM] = useState(25);
  const [timeS, setTimeS] = useState(0);
  const [paceM, setPaceM] = useState(5);
  const [paceS, setPaceS] = useState(0);
  const [calcMode, setCalcMode] = useState('pace'); // calculate 'pace', 'time', or 'distance'

  const calculate = () => {
    const totalTimeSeconds = timeH * 3600 + timeM * 60 + timeS;
    const totalPaceSeconds = paceM * 60 + paceS;

    if (calcMode === 'pace') {
      if (distance <= 0) return;
      const paceSeconds = totalTimeSeconds / distance;
      setPaceM(Math.floor(paceSeconds / 60));
      setPaceS(Math.round(paceSeconds % 60));
    } else if (calcMode === 'time') {
      const timeSeconds = distance * totalPaceSeconds;
      setTimeH(Math.floor(timeSeconds / 3600));
      setTimeM(Math.floor((timeSeconds % 3600) / 60));
      setTimeS(Math.round(timeSeconds % 60));
    } else if (calcMode === 'distance') {
      if (totalPaceSeconds <= 0) return;
      const dist = totalTimeSeconds / totalPaceSeconds;
      setDistance(Math.round(dist * 100) / 100);
    }
  };

  // Realtime calculation — watch only inputs for the active mode to avoid circular updates
  useEffect(() => {
    if (calcMode === 'pace') {
      if (distance > 0) calculate();
    } else if (calcMode === 'time') {
      calculate();
    } else if (calcMode === 'distance') {
      calculate();
    }
  }, [calcMode, distance, timeH, timeM, timeS, paceM, paceS]);

  const handleReset = () => {
    setDistance(5.0);
    setTimeH(0);
    setTimeM(25);
    setTimeS(0);
    setPaceM(5);
    setPaceS(0);
    setCalcMode('pace');
  };

  return (
    <div className="space-y-6 text-sm">
      <div className="flex gap-2">
        {(['pace', 'time', 'distance'] as const).map(m => (
          <button 
            key={m} onClick={() => setCalcMode(m)}
            className={`px-3 py-1 rounded text-xs font-bold capitalize ${calcMode === m ? 'bg-[#1a3c5e] text-white' : 'bg-gray-100 dark:bg-gray-800'}`}
          >
            {tr(m === 'pace' ? 'Calculate Pace' : m === 'time' ? 'Calculate Time' : 'Calculate Distance')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Distance */}
        <div className="border border-gray-150 dark:border-gray-800 p-4 rounded-xl">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">{tr('Distance (km/mi)')}</label>
          <input 
            type="number" step="0.01" value={distance} onChange={(e) => setDistance(Number(e.target.value))} disabled={calcMode === 'distance'}
            className="w-full p-2 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm disabled:bg-gray-100 dark:disabled:bg-gray-900"
          />
        </div>

        {/* Time */}
        <div className="border border-gray-150 dark:border-gray-800 p-4 rounded-xl">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">{tr('Duration (hr:min:sec)')}</label>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-center">
            <input type="number" placeholder="Hr" value={timeH} onChange={(e) => setTimeH(Number(e.target.value))} disabled={calcMode === 'time'} className="p-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-center text-xs" />
            <input type="number" placeholder="Min" value={timeM} onChange={(e) => setTimeM(Number(e.target.value))} disabled={calcMode === 'time'} className="p-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-center text-xs" />
            <input type="number" placeholder="Sec" value={timeS} onChange={(e) => setTimeS(Number(e.target.value))} disabled={calcMode === 'time'} className="p-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-center text-xs" />
          </div>
        </div>

        {/* Pace */}
        <div className="border border-gray-150 dark:border-gray-800 p-4 rounded-xl">
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">{tr('Pace (min:sec)')}</label>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-center">
            <input type="number" placeholder="Min" value={paceM} onChange={(e) => setPaceM(Number(e.target.value))} disabled={calcMode === 'pace'} className="p-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-center text-xs" />
            <input type="number" placeholder="Sec" value={paceS} onChange={(e) => setPaceS(Number(e.target.value))} disabled={calcMode === 'pace'} className="p-1 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-center text-xs" />
          </div>
        </div>
      </div>

      <button onClick={handleReset} className="btn btn-outline" style={{ height: '38px', fontSize: '0.8125rem' }}>
        ↺ {tr('Reset')}
      </button>
    </div>
  );
}

// ==========================================
// 40. SLEEP CYCLE CALCULATOR
// ==========================================
export function SleepCycleCalculator() {
  const { tr, fmtTime } = useToolUi();
  const [bedtime, setBedtime] = useState('22:00');
  const [wakeTimes, setWakeTimes] = useState<string[]>([]);

  const calculate = () => {
    const [h, m] = bedtime.split(':').map(Number);
    const date = new Date();
    date.setHours(h);
    date.setMinutes(m);
    date.setSeconds(0);

    // 15 mins to fall asleep
    const startTime = date.getTime() + 15 * 60 * 1000;

    // Standard 90-minute sleep cycles (suggesting 3, 4, 5, and 6 cycles)
    const cycles = [3, 4, 5, 6];
    const results = cycles.map(c => {
      const cycleTime = startTime + c * 90 * 60 * 1000;
      const targetDate = new Date(cycleTime);
      return fmtTime(targetDate, { hour: 'numeric', minute: '2-digit' });
    });

    setWakeTimes(results);
  };

  useEffect(() => {
    calculate();
  }, [bedtime]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-2">{tr('Expected Bedtime')}</label>
          <input 
            type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)}
            className="w-full p-2.5 border border-gray-200 dark:border-gray-800 rounded bg-white dark:bg-gray-900 text-sm"
          />
        </div>
      </div>

      <div className="bg-[#1a3c5e] text-white p-5 rounded-xl">
        <span className="text-xs font-bold text-white/80 uppercase mb-3 block text-center">{tr('Suggested Wake Times')}</span>
        <div className="grid grid-cols-2 gap-3">
          {wakeTimes.map((time, idx) => (
            <div key={idx} className="bg-white/10 border border-white/5 rounded-lg p-2.5 text-center shadow-sm">
              <span className="text-sm font-bold text-white block">{time}</span>
              <span className="text-[9px] text-white/70 block mt-0.5">({idx + 3} {tr('Sleep Cycles')})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
