import {
  CalendarDays,
  FileHeart,
  FileText,
  Headphones,
  Heart,
  Home,
  Mic,
  Phone,
  Plus,
  Settings,
  ShieldPlus,
} from "lucide-react";

const navigation = [
  { label: "Home", icon: Home, active: true },
  { label: "My Appointments", icon: CalendarDays },
  { label: "Prescriptions", icon: FileText },
  { label: "Medical Reports", icon: FileHeart },
  { label: "Health Records", icon: Heart },
  { label: "Medicine Reminders", icon: ShieldPlus },
  { label: "Profile Settings", icon: Settings },
  { label: "Support", icon: Headphones },
];

const Sidebar = () => {
  return (
    <div className="flex h-full min-h-0 flex-col px-6 py-5">
      <div className="mb-5 flex shrink-0 items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-[18px] bg-gradient-to-br from-blue-600 to-teal-400 text-white shadow-lg shadow-blue-200">
          <ShieldPlus size={28} strokeWidth={2.7} />
        </div>
        <div>
          <h1 className="text-2xl font-bold leading-tight text-[#101a44]">
            MediCare AI
          </h1>
          <p className="text-sm text-slate-500">Your AI Health Assistant</p>
        </div>
      </div>

      <button
        type="button"
        className="mb-4 flex h-11 w-full shrink-0 items-center justify-center gap-3 rounded-lg bg-blue-600 text-base font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
      >
        <Plus size={21} />
        New Chat
      </button>

      <nav className="shrink-0 space-y-1">
        {navigation.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            className={`flex h-10 w-full items-center gap-4 rounded-lg px-3.5 text-left text-[15px] font-medium transition ${
              active
                ? "bg-blue-50 text-blue-700 shadow-sm"
                : "text-[#17234f] hover:bg-slate-50"
            }`}
          >
            <Icon
              size={21}
              className={active ? "text-blue-700" : "text-[#27416f]"}
            />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-4 min-h-0 space-y-3 overflow-y-auto pb-1">
        <section className="rounded-lg border border-cyan-100 bg-cyan-50/70 p-3.5">
          <h2 className="text-base font-semibold text-teal-700">
            Talk to AI Assistant
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Book appointments, get info, or ask any health questions.
          </p>
          <button
            type="button"
            className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            <Mic size={18} />
            Start Voice Chat
          </button>
        </section>

        <section className="rounded-lg border border-cyan-100 bg-cyan-50/70 p-3.5">
          <h2 className="text-base font-semibold text-teal-700">AI Call Me</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Have our AI assistant call you to book or manage appointment.
          </p>
          <div className="mt-3 flex h-11 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-[#243052] shadow-sm">
            <span className="text-xs font-bold text-teal-700" aria-hidden="true">
              IN
            </span>
            <span className="text-sm font-medium">+91 98765 43210</span>
          </div>
          <button
            type="button"
            className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-600 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            <Phone size={17} />
            Call Me Now
          </button>
        </section>
      </div>
    </div>
  );
};

export default Sidebar;
