"use client";

interface TimeSlotPickerProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
}

export default function TimeSlotPicker({ selectedDate, selectedTime, onTimeSelect }: TimeSlotPickerProps) {
  if (!selectedDate) {
    return (
      <div className="bg-black border border-white/10 rounded-xl p-8 text-center">
        <p className="text-white/60">Please select a date first</p>
      </div>
    );
  }

  const generateTimeSlots = () => {
    const slots: string[] = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute of [0, 30]) {
        const time24 = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const hour12 = hour % 12 || 12;
        const ampm = hour < 12 ? 'AM' : 'PM';
        const time12 = `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
        slots.push(time12);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();
  const isToday = selectedDate.toDateString() === new Date().toDateString();

  return (
    <div className="bg-black border border-white/10 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Select a time
      </h3>
      <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
        {timeSlots.map((time) => {
          const isSelected = selectedTime === time;
          const [hour12, minute, ampm] = time.split(/[: ]/);
          const hour = parseInt(hour12);
          const isPast = isToday && (() => {
            const now = new Date();
            const slotTime = new Date();
            slotTime.setHours(ampm === 'PM' && hour !== 12 ? hour + 12 : hour === 12 && ampm === 'AM' ? 0 : hour, parseInt(minute), 0);
            return slotTime < now;
          })();

          return (
            <button
              key={time}
              onClick={() => !isPast && onTimeSelect(time)}
              disabled={isPast}
              className={`
                px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${isPast
                  ? "bg-white/5 text-white/20 cursor-not-allowed border border-white/5"
                  : isSelected
                  ? "bg-[#1CE783] text-black shadow-md transform scale-105 font-semibold"
                  : "bg-white/5 text-white/70 hover:bg-[#1CE783]/20 hover:text-[#1CE783] hover:border-[#1CE783]/30 border border-white/10"
                }
              `}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
}
