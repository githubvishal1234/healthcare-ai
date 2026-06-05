import { CalendarDays, Clock } from "lucide-react";

const AppointmentCard = () => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold text-blue-700">
          <CalendarDays size={20} />
          Upcoming Appointment
        </h2>
        <button type="button" className="text-sm font-semibold text-blue-600">
          View All
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="grid grid-cols-[94px_1fr]">
          <div className="flex flex-col items-center justify-center border-r border-slate-200 bg-slate-50 py-5 text-[#101a44]">
            <span className="text-4xl font-bold leading-none">12</span>
            <span className="mt-2 text-base font-semibold leading-none">JUN</span>
            <span className="mt-1 text-sm font-medium text-slate-500">THU</span>
          </div>

          <div className="p-5">
            <h3 className="text-base font-bold text-[#101a44]">
              Dr. Ananya Sharma
            </h3>
            <p className="mt-1 text-sm text-slate-500">Cardiologist</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
              <Clock size={16} className="text-blue-700" />
              <span>11:00 AM • Thursday</span>
            </div>
            <span className="mt-4 inline-flex rounded-lg bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
              Confirmed
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mt-4 h-11 w-full rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
      >
        View Appointment Details
      </button>
    </section>
  );
};

export default AppointmentCard;
