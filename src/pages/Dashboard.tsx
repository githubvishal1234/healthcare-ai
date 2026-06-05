import { Bell, ChevronDown } from "lucide-react";
import AppointmentCard from "../components/AppointmentCard";
import AICallMe from "../components/AICallMe";
import ChatWindow from "../components/ChatWindow";
import DoctorCard from "../components/DoctorCard";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="h-screen overflow-hidden bg-[#f6f9fe] text-[#0b1744]">
      <div className="mx-auto flex h-full max-w-[1720px] overflow-hidden border-x border-slate-200/70 bg-white/50">
        <aside className="hidden w-[320px] shrink-0 border-r border-slate-200/80 bg-white/90 xl:block">
          <Sidebar />
        </aside>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="flex h-[86px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/85 px-5 backdrop-blur md:px-8">
            <div>
              <h1 className="text-xl font-bold tracking-normal text-[#101a44] md:text-2xl">
                Hello, Ravi Kumar <span aria-hidden="true">👋</span>
              </h1>
              <p className="mt-1 text-sm text-slate-500 md:text-base">
                How can I help you with your healthcare today?
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Notifications"
                className="relative hidden size-10 items-center justify-center rounded-full border border-transparent text-slate-700 transition hover:border-slate-200 hover:bg-slate-50 sm:inline-flex"
              >
                <Bell size={22} />
                <span className="absolute right-0.5 top-0 flex size-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">
                  3
                </span>
              </button>

              <button
                type="button"
                className="flex items-center gap-3 rounded-full border border-transparent py-1.5 pl-1.5 pr-2 transition hover:border-slate-200 hover:bg-slate-50"
              >
                <img
                  src="https://randomuser.me/api/portraits/men/46.jpg"
                  alt="Ravi Kumar"
                  className="size-11 rounded-full object-cover ring-2 ring-cyan-100"
                />
                <span className="hidden text-sm font-semibold text-[#101a44] md:inline">
                  Ravi Kumar
                </span>
                <ChevronDown size={16} className="text-slate-500" />
              </button>
            </div>
          </header>

          <div className="grid min-h-0 flex-1 gap-5 p-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:p-5">
            <ChatWindow />

            <aside className="min-h-0 space-y-4 overflow-y-auto pr-1">
              <AppointmentCard />
              <DoctorCard />
              <AICallMe />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
