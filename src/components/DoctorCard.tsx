import { BriefcaseBusiness, Star } from "lucide-react";

const doctors = [
  {
    name: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    exp: "12+ Years Exp.",
    rating: "4.8",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Dr. Rajat Verma",
    specialty: "General Physician",
    exp: "10+ Years Exp.",
    rating: "4.7",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Dr. Priya Patel",
    specialty: "Dermatologist",
    exp: "8+ Years Exp.",
    rating: "4.9",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const DoctorCard = () => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-semibold text-blue-700">Top Doctors</h2>
        <button type="button" className="text-sm font-semibold text-blue-600">
          View All
        </button>
      </div>

      <div className="divide-y divide-slate-200">
        {doctors.map((doctor) => (
          <article
            key={doctor.name}
            className="grid grid-cols-[56px_1fr_auto] items-center gap-3 py-3 first:pt-0 last:pb-0"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="size-14 rounded-full object-cover ring-2 ring-slate-100"
            />

            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-[#101a44]">
                {doctor.name}
              </h3>
              <p className="mt-0.5 text-sm text-slate-500">{doctor.specialty}</p>
              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-500">
                <BriefcaseBusiness size={13} />
                {doctor.exp}
              </div>
            </div>

            <div className="flex items-center gap-1 text-sm font-semibold text-[#101a44]">
              <Star size={16} className="fill-amber-400 text-amber-400" />
              {doctor.rating}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default DoctorCard;
