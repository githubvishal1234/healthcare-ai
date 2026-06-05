import { UploadCloud, FileText } from "lucide-react";

const ReportUpload = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">

      <h2 className="font-semibold text-blue-600 mb-5">
        Medical Reports
      </h2>

      <label
        htmlFor="report"
        className="cursor-pointer block"
      >
        <div className="border-2 border-dashed border-blue-300 rounded-2xl p-6 text-center hover:bg-blue-50 transition">

          <UploadCloud
            size={40}
            className="mx-auto text-blue-600 mb-3"
          />

          <p className="font-medium">
            Upload Report
          </p>

          <p className="text-sm text-gray-500 mt-1">
            PDF, JPG, PNG
          </p>

        </div>
      </label>

      <input
        id="report"
        type="file"
        className="hidden"
      />

      <div className="mt-5 bg-slate-50 rounded-2xl p-4">

        <div className="flex items-center gap-2 mb-2">
          <FileText size={18} />
          <span className="font-medium">
            AI Summary Includes
          </span>
        </div>

        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Key Findings</li>
          <li>• Abnormal Values</li>
          <li>• Doctor Recommendations</li>
          <li>• Follow-up Suggestions</li>
        </ul>

      </div>
    </div>
  );
};

export default ReportUpload;