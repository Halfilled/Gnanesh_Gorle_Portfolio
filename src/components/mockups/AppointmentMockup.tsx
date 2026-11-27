import React, { useState } from 'react';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

export const AppointmentMockup: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<string>('02:30 PM');
  const [isBooked, setIsBooked] = useState(false);

  const slots = [
    { time: '10:00 AM', status: 'available' },
    { time: '11:15 AM', status: 'booked' },
    { time: '02:30 PM', status: 'available' },
    { time: '03:45 PM', status: 'available' },
    { time: '04:30 PM', status: 'booked' },
  ];

  return (
    <div className="w-full bg-[#101010] rounded-2xl border border-[#E6D5BD]/20 p-4 text-[#E6D5BD] shadow-xl overflow-hidden text-xs">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#D5360C] text-[#E6D5BD] flex items-center justify-center font-bold">
            <Calendar className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-[#E6D5BD] tracking-tight font-serif text-sm">Faculty Consultation Scheduler</span>
        </div>
        <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-[#E6D5BD] border border-white/15 font-bold">
          Active Semester
        </span>
      </div>

      {/* Professor Profile Bar in Warm Ivory */}
      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between mb-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#D5360C] flex items-center justify-center font-bold text-[#E6D5BD] text-[10px]">
            DR
          </div>
          <div>
            <div className="font-bold text-[#E6D5BD] leading-tight font-serif text-sm">Dr. V. Prasad, Ph.D.</div>
            <div className="text-[10px] text-[#E6D5BD]/60">Department of Computer Science &bull; ANITS</div>
          </div>
        </div>
        <span className="text-[10px] font-mono text-[#D5360C] bg-white/10 px-2.5 py-0.5 rounded-md font-bold border border-white/15">
          Open Hours
        </span>
      </div>

      {/* Date Bar & Time Slot Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        
        {/* Calendar strip */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#E6D5BD]">
            <span className="font-serif text-xs">November 2026</span>
            <div className="flex items-center gap-1">
              <ChevronLeft className="w-3 h-3 text-[#E6D5BD]/60" />
              <ChevronRight className="w-3 h-3 text-[#E6D5BD]/60" />
            </div>
          </div>
          
          <div className="grid grid-cols-5 gap-1 text-center">
            {['Mon 16', 'Tue 17', 'Wed 18', 'Thu 19', 'Fri 20'].map((d, i) => (
              <div 
                key={i} 
                className={`py-1 rounded-lg text-[10px] cursor-pointer transition-all ${
                  i === 1 ? 'bg-[#D5360C] text-[#E6D5BD] font-bold' : 'hover:bg-white/10 text-[#E6D5BD]/70'
                }`}
              >
                {d}
              </div>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#E6D5BD]/60 font-semibold">
            <span>Available Windows</span>
            <span>45 min slots</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {slots.map((s, idx) => (
              <button
                key={idx}
                disabled={s.status === 'booked'}
                onClick={() => setSelectedSlot(s.time)}
                className={`py-1 px-2 rounded-lg text-[10px] font-mono flex items-center justify-between transition-all ${
                  s.status === 'booked' 
                    ? 'opacity-30 bg-white/5 line-through cursor-not-allowed text-white/40'
                    : selectedSlot === s.time
                    ? 'bg-[#D5360C] text-[#E6D5BD] font-bold shadow'
                    : 'bg-white/10 hover:border-[#D5360C] text-[#E6D5BD] border border-white/10'
                }`}
              >
                <span>{s.time}</span>
                {selectedSlot === s.time && <CheckCircle2 className="w-2.5 h-2.5" />}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Booking State & Action */}
      <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between shadow-sm">
        <div className="space-y-0.5">
          <div className="text-[10px] text-[#E6D5BD]/60">Selected Consultation Slot:</div>
          <div className="font-bold text-[#E6D5BD] text-xs font-mono">
            Tue, Nov 17 &bull; {selectedSlot}
          </div>
        </div>

        <button
          onClick={() => setIsBooked(true)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
            isBooked
              ? 'bg-white text-[#101010]'
              : 'bg-[#D5360C] text-[#E6D5BD] hover:bg-white hover:text-[#101010]'
          }`}
        >
          {isBooked ? 'Slot Confirmed!' : 'Reserve Appointment'}
        </button>
      </div>

      {/* Footer Meta */}
      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E6D5BD]/60 font-mono">
        <span>MySQL &bull; Role-Based Access</span>
        <span className="text-[#D5360C] font-semibold">&bull; Interactive Simulation</span>
      </div>
    </div>
  );
};
