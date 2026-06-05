const MedicineReminder = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">

      <h2 className="text-lg font-bold mb-4">
        💊 Today's Medicines
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
          <span>Morning</span>
          <span className="text-green-600 font-medium">
            ✓ Completed
          </span>
        </div>

        <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
          <span>Afternoon</span>
          <span className="text-green-600 font-medium">
            ✓ Completed
          </span>
        </div>

        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-xl">
          <span>Evening</span>
          <span className="text-yellow-600 font-medium">
            ⏳ Pending
          </span>
        </div>

      </div>

    </div>
  );
};

export default MedicineReminder;