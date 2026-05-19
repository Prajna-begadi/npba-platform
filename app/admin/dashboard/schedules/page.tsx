'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, MapPin, Users, Plus, Trash2, X, PlusCircle } from 'lucide-react';

interface CustomSchedule {
  id: string;
  title: string;
  batch: string;
  date: string;
  time_start: string;
  time_end: string;
  location: string;
  coach: string;
}

const INITIAL_SCHEDULES: CustomSchedule[] = [
  {
    id: '1',
    title: 'Advanced Tactics Drill',
    batch: 'Advanced Prep',
    date: '2025-05-20',
    time_start: '05:30',
    time_end: '08:00',
    location: 'KSHA Courts',
    coach: 'G.M. Nischitha',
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
  },
];

export default function AdminSchedulesPage() {
  const [schedules, setSchedules] = useState<CustomSchedule[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [batch, setBatch] = useState('Beginner Coaching');
  const [date, setDate] = useState('');
  const [timeStart, setTimeStart] = useState('');
  const [timeEnd, setTimeEnd] = useState('');
  const [location, setLocation] = useState('KSHA Courts');
  const [coach, setCoach] = useState('G.M. Nischitha');

  useEffect(() => {
    const stored = localStorage.getItem('npba_schedules');
    if (stored) {
      try {
        setSchedules(JSON.parse(stored));
      } catch {
        setSchedules(INITIAL_SCHEDULES);
      }
    } else {
      setSchedules(INITIAL_SCHEDULES);
      localStorage.setItem('npba_schedules', JSON.stringify(INITIAL_SCHEDULES));
    }
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newSch: CustomSchedule = {
      id: `sch-${Date.now()}`,
      title,
      batch,
      date,
      time_start: timeStart,
      time_end: timeEnd,
      location,
      coach,
    };
    const updated = [...schedules, newSch];
    setSchedules(updated);
    localStorage.setItem('npba_schedules', JSON.stringify(updated));
    setTitle('');
    setDate('');
    setTimeStart('');
    setTimeEnd('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    const updated = schedules.filter((sch) => sch.id !== id);
    setSchedules(updated);
    localStorage.setItem('npba_schedules', JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-red-500" /> Training Schedules
          </h1>
          <p className="text-gray-400 text-sm mt-1">Manage and plan the training sessions for various batches.</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-red-600/20"
        >
          <Plus className="w-4 h-4" /> Add Session
        </button>
      </div>

      {/* Add Form Popup */}
      <AnimatePresence>
        {showAddForm && (
          <>
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0a1628] border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative z-50"
              >
                <div className="p-5 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-white font-bold flex items-center gap-2">
                    <PlusCircle className="w-5 h-5 text-red-500" /> Add Training Session
                  </h3>
                  <button onClick={() => setShowAddForm(false)} className="p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="p-5 space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Session Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Speed Smash Drills"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Batch</label>
                      <select
                        value={batch}
                        onChange={(e) => setBatch(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                      >
                        <option value="Beginner Coaching" className="bg-navy">Beginner Coaching</option>
                        <option value="Intermediate Training" className="bg-navy">Intermediate Training</option>
                        <option value="Advanced Prep" className="bg-navy">Advanced Prep</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Coach</label>
                      <select
                        value={coach}
                        onChange={(e) => setCoach(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                      >
                        <option value="G.M. Nischitha" className="bg-navy">G.M. Nischitha</option>
                        <option value="Manjunath G." className="bg-navy">Manjunath G.</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Date</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Start</label>
                      <input
                        type="time"
                        required
                        value={timeStart}
                        onChange={(e) => setTimeStart(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">End</label>
                      <input
                        type="time"
                        required
                        value={timeEnd}
                        onChange={(e) => setTimeEnd(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 text-sm font-medium mb-2 block">Location</label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-red-500/50 transition-all text-sm"
                    >
                      <option value="KSHA Courts" className="bg-navy">KSHA Courts</option>
                      <option value="Malleshwaram Association" className="bg-navy">Malleshwaram Association</option>
                    </select>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-sm font-semibold transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-semibold rounded-xl transition-all"
                    >
                      Save Session
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
            <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowAddForm(false)} />
          </>
        )}
      </AnimatePresence>

      {/* Schedules List */}
      <div className="space-y-4">
        {schedules.map((sch, i) => (
          <motion.div
            key={sch.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Date Box */}
              <div className="bg-red-600/10 border border-red-500/20 px-4 py-3 rounded-2xl text-center shrink-0 min-w-[90px]">
                <p className="text-xs text-red-400 font-semibold uppercase">
                  {new Date(sch.date).toLocaleDateString('en-US', { month: 'short' })}
                </p>
                <p className="text-2xl font-bold text-white leading-none mt-1">
                  {new Date(sch.date).toLocaleDateString('en-US', { day: 'numeric' })}
                </p>
              </div>

              {/* Detail */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white">
                    {sch.batch}
                  </span>
                  <span className="text-[10px] text-gray-400">Coach: {sch.coach}</span>
                </div>
                <h3 className="text-white font-bold text-base leading-snug">{sch.title}</h3>
                <div className="flex flex-wrap gap-4 mt-2.5 text-gray-500 text-xs">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{sch.time_start} - {sch.time_end}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{sch.location}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDelete(sch.id)}
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 p-2 rounded-xl hover:bg-red-500/10 transition-all shrink-0 self-end md:self-center"
            >
              <Trash2 className="w-4 h-4" /> Cancel Session
            </button>
          </motion.div>
        ))}
      </div>

      {schedules.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500">No scheduled sessions found.</p>
        </div>
      )}
    </div>
  );
}
