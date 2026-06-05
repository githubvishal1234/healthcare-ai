import {
  Bot,
  CalendarDays,
  CloudUpload,
  HeartPulse,
  MessageCircle,
  Mic,
  Paperclip,
  Pill,
  Send,
  Stethoscope,
  UserRound,
} from "lucide-react";

const messages = [
  {
    role: "assistant",
    time: "10:30 AM",
    text: "Hello! I'm your AI Health Assistant.\nYou can book appointments, check doctor availability, or ask any health related questions.",
  },
  {
    role: "user",
    time: "10:31 AM",
    text: "I want to book an appointment",
  },
  {
    role: "assistant",
    time: "10:31 AM",
    text: "Sure! I'll help you book an appointment.\nMay I know your name please?",
  },
  {
    role: "user",
    time: "10:31 AM",
    text: "Ravi Kumar",
  },
  {
    role: "assistant",
    time: "10:31 AM",
    text: "Thanks Ravi Kumar. Please provide your mobile number.",
  },
  {
    role: "user",
    time: "10:32 AM",
    text: "9876543210",
  },
  {
    role: "assistant",
    time: "10:32 AM",
    text: "Great! Which department would you like to visit?\nYou can choose from below options.",
  },
];

const departments = [
  { label: "General Physician", icon: Stethoscope },
  { label: "Cardiologist", icon: HeartPulse },
  { label: "Dermatologist", icon: UserRound },
  { label: "Orthopedist", icon: Pill },
];

const shortcuts = [
  {
    label: "Book Appointment",
    description: "Book with specialist in just a few clicks",
    icon: CalendarDays,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    label: "Upload Reports",
    description: "Upload test reports and get AI insights",
    icon: CloudUpload,
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    label: "Medicine Reminders",
    description: "Never miss your medication",
    icon: Pill,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    label: "Health Q&A",
    description: "Ask any health related questions",
    icon: MessageCircle,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
];

const ChatWindow = () => {
  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-200/70">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 md:px-5">
        <div className="space-y-2.5">
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            const showDepartments = index === messages.length - 1;

            return (
              <div
                key={`${message.role}-${message.time}-${index}`}
                className={`flex items-end gap-3 ${isUser ? "justify-end" : ""}`}
              >
                {!isUser && (
                  <div className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-blue-700 ring-4 ring-cyan-50">
                    <Bot size={22} />
                  </div>
                )}

                <div className={isUser ? "flex max-w-[72%] flex-col items-end" : "max-w-[72%]"}>
                  <div
                    className={`rounded-lg border px-4 py-2.5 text-[15px] leading-6 shadow-sm ${
                      isUser
                        ? "border-blue-100 bg-blue-50 text-[#101a44]"
                        : "border-slate-200 bg-white text-[#101a44]"
                    }`}
                  >
                    {message.text.split("\n").map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    <div
                      className={`mt-1 flex items-center gap-2 text-xs ${
                        isUser ? "justify-end text-slate-500" : "text-slate-500"
                      }`}
                    >
                      <span>{message.time}</span>
                      {isUser && <span className="font-semibold text-blue-600">✓✓</span>}
                    </div>
                  </div>

                  {showDepartments && (
                    <div className="mt-2 grid w-full grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                      {departments.map(({ label, icon: Icon }) => (
                        <button
                          key={label}
                          type="button"
                          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-[#101a44] transition hover:border-blue-200 hover:bg-blue-50"
                        >
                          <Icon size={18} className="text-blue-600" />
                          <span className="truncate">{label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-100 px-4 pb-2.5 pt-2.5 md:px-5">
        <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[#101a44] outline-none placeholder:text-slate-500"
            />
            <button
              type="button"
              aria-label="Attach file"
              className="flex size-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
            >
              <Paperclip size={20} />
            </button>
            <button
              type="button"
              aria-label="Voice input"
              className="flex size-9 items-center justify-center rounded-full border border-blue-100 text-blue-600 transition hover:bg-blue-50"
            >
              <Mic size={21} />
            </button>
            <button
              type="button"
              aria-label="Send message"
              className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
            >
              <Send size={19} />
            </button>
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-slate-500">
          AI responses are not a substitute for professional medical advice. Always consult a doctor.
        </p>
      </div>

      <div className="grid shrink-0 gap-3 border-t border-slate-100 bg-slate-50/70 p-3 sm:grid-cols-2 xl:grid-cols-4">
        {shortcuts.map(({ label, description, icon: Icon, color, bg }) => (
          <button
            key={label}
            type="button"
            className="grid min-h-[72px] grid-cols-[40px_1fr] items-center gap-3 rounded-lg bg-white px-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className={`flex size-10 items-center justify-center rounded-lg ${bg} ${color}`}>
              <Icon size={22} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-[#101a44]">
                {label}
              </span>
              <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                {description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ChatWindow;
