import { Mic } from "lucide-react";

const VoiceAssistant = () => {
  return (
    <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-lg">
      <Mic size={20} />
      Start Voice Chat
    </button>
  );
};

export default VoiceAssistant;