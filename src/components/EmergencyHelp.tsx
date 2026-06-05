const EmergencyHelp = () => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-5">

      <h2 className="text-xl font-bold text-red-600 mb-4">
        🚨 Emergency Help
      </h2>

      <div className="space-y-3">

        <div className="bg-white p-3 rounded-xl">
          ❤️ Chest Pain
        </div>

        <div className="bg-white p-3 rounded-xl">
          🫁 Breathing Difficulty
        </div>

        <div className="bg-white p-3 rounded-xl">
          🧠 Stroke Symptoms
        </div>

      </div>

      <button className="w-full mt-5 bg-red-600 text-white py-3 rounded-xl hover:bg-red-700">
        Call Emergency
      </button>

    </div>
  );
};

export default EmergencyHelp;