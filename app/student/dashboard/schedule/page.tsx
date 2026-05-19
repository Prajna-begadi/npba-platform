'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon, Clock, MapPin, Sparkles, Navigation,
  User, CheckCircle, ArrowRight, BookOpen
} from 'lucide-react';

interface StudentSchedule {
  id: string;
  title: string;
  batch: string;
  date: string;
  time_start: string;
  time_end: string;
  location: string;
  coach: string;
  status?: 'today' | 'upcoming' | 'completed';
}

const STUDENT_SCHEDULES: StudentSchedule[] = [
  {
    id: '1',
    title: 'Advanced Tactics Drill',
    batch: 'Advanced Prep',
    date: '2025-05-20',
    time_start: '05:30',
    time_end: '08:00',
    location: 'KSHA Courts',
    coach: 'G.M. Nischitha',
    status: 'today',
  },
  {
    id: '2',
    title: 'Intermediate Footwork & Agility',
    batch: 'Intermediate Training',
    date: '2025-05-20',
    time_start: '07:30',
    time_end: '09:00',
    location: 'Malleshwaram Association',
    coach: 'Manjunath G.',
    status: 'today',
  },
  {
    id: '3',
    title: 'Beginner Foundations',
    batch: 'Beginner Coaching',
    date: '2025-05-21',
    time_start: '06:00',
    time_end: '07:30',
    location: 'KSHA Courts',
    coach: 'G.M. Nischitha',
    status: 'upcoming',
  },
];

const statusStyles: Record<string, { label: string; text: string; bg: string; border: string }> = {
  today: {
    label: 'Session Today',
    text: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/25',
  },
  upcoming: {
    label: 'Upcoming Confirmed',
    text: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  completed: {
    label: 'Session Completed',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
};

export default function StudentSchedulePage() {
  const [schedules, setSchedules] = useState<StudentSchedule[]>([]);
  const [filterBatch, setFilterBatch] = useState('All');

  useEffect(() => {
    const stored = localStorage.getItem('npba_schedules');
    if (stored) {
      try {
        setSchedules(JSON.parse(stored));
      } catch {
        setSchedules(STUDENT_SCHEDULES);
      }
    } else {
      setSchedules(STUDENT_SCHEDULES);
      localStorage.setItem('npba_schedules', JSON.stringify(STUDENT_SCHEDULES));
    }
  }, []);

  const getStatus = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    if (dateStr === today) return 'today';
    if (dateStr > today) return 'upcoming';
    return 'completed';
  };

  const batchesList = ['All', ...Array.from(new Set(schedules.map((s) => s.batch)))];

  const filtered = schedules.map(s => ({
    ...s,
    status: s.status || getStatus(s.date)
  })).filter(
    (s) => filterBatch === 'All' || s.batch === filterBatch
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <CalendarIcon className="w-6 h-6 text-red-500" /> Training Schedule
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Stay updated with your daily batches, court allocations, and coaching schedules.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-400 font-semibold shrink-0">
          <Sparkles className="w-4 h-4 text-red-500" /> State Selection Cohort
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mr-2">Filter Batch:</span>
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/5">
          {batchesList.map((batch) => (
            <button
              key={batch}
              onClick={() => setFilterBatch(batch)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filterBatch === batch
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {batch}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-white/5 ml-4 pl-6 md:pl-8 space-y-6">
        {filtered.map((sch, i) => {
          const status = statusStyles[sch.status] || statusStyles.upcoming;
          return (
            <motion.div
              key={sch.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative group"
            >
              {/* Timeline Indicator Ring */}
              <div className="absolute -left-[39px] md:-left-[47px] top-4 w-6 h-6 rounded-full bg-[#060e1a] border-2 border-red-500 flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              </div>

              {/* Schedule Card Container */}
              <div className="bg-[#0a1628] border border-white/5 hover:border-white/15 rounded-3xl p-6 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/[0.01] to-transparent pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Calendar Widget Block */}
                  <div className="bg-gradient-to-br from-red-600/10 to-red-700/5 border border-red-500/25 px-5 py-4 rounded-2xl text-center shrink-0 min-w-[100px] shadow-inner flex flex-col justify-center">
                    <p className="text-xs text-red-400 font-extrabold uppercase tracking-widest">
                      {new Date(sch.date).toLocaleDateString('en-US', { month: 'short' })}
                    </p>
                    <p className="text-3xl font-black text-white leading-none mt-1">
                      {new Date(sch.date).toLocaleDateString('en-US', { day: 'numeric' })}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-2 font-semibold">
                      {new Date(sch.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                  </div>

                  {/* Program Metadata Description */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                        {sch.batch}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${status.bg} ${status.text} ${status.border}`}>
                        {status.label}
                      </span>
                    </div>

                    <h3 className="text-white font-extrabold text-lg leading-snug group-hover:text-red-400 transition-colors">
                      {sch.title}
                    </h3>

                    <div className="flex flex-wrap gap-4 pt-1.5 text-gray-400 text-xs font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-red-500" />
                        {sch.time_start} - {sch.time_end}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-amber-500" />
                        {sch.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-blue-400" />
                        Coach {sch.coach}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Navigation Directions Link */}
                <div className="shrink-0 flex items-center gap-3">
                  <a
                    href={`https://maps.google.com/?q=${sch.location}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-white hover:text-red-400 py-3 px-5 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/20 transition-all font-bold cursor-pointer"
                  >
                    <Navigation className="w-4 h-4" /> View Map Directions
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-[#0a1628] rounded-3xl border border-white/5">
          <p className="text-gray-500 font-medium">No scheduled coaching sessions match selection.</p>
        </div>
      )}
    </div>
  );
}
