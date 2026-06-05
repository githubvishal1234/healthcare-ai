import { Bot, PhoneCall } from "lucide-react";

const bars = [26, 42, 58, 76, 50, 34, 46, 66, 40, 30, 54, 70, 48, 36];

const AICallMe = () => {
  return (
    <section className="relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-700 via-blue-500 to-teal-400 p-5 text-white shadow-xl shadow-blue-200">
      <div className="relative z-10">
        <div className="mb-2 flex items-center gap-2">
          <h2 className="text-xl font-bold">Call Our AI Assistant</h2>
          <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold text-blue-700">
            New
          </span>
        </div>

        <p className="max-w-[230px] text-sm leading-6 text-white/90">
          Speak to our AI assistant over call and book your appointment in seconds.
        </p>

        <div className="mt-8 flex h-20 items-end gap-1.5 opacity-45">
          {bars.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="w-1.5 rounded-full bg-white"
              style={{ height }}
            />
          ))}
        </div>

        <button
          type="button"
          className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-white text-base font-bold text-blue-700 shadow-lg shadow-blue-900/10 transition hover:bg-blue-50"
        >
          <PhoneCall size={21} />
          Call Me Now
        </button>
      </div>

      <div className="absolute bottom-16 right-4 flex size-28 items-center justify-center rounded-full bg-white/95 shadow-2xl shadow-blue-900/20">
        <div className="flex size-20 items-center justify-center rounded-full bg-[#102a5c] text-cyan-200">
          <Bot size={42} strokeWidth={1.8} />
        </div>
        <span className="absolute right-4 top-9 h-9 w-4 rounded-r-full border-y-4 border-r-4 border-blue-500" />
        <span className="absolute bottom-7 right-3 h-2 w-8 rounded-full bg-blue-500" />
      </div>
    </section>
  );
};

export default AICallMe;
