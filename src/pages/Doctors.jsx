import { useState } from "react";
import { useNavigate } from "react-router-dom";
import doctors from "../data/doctors.json";

// Get unique specializations for filter dropdown
const specializations = ["All", ...new Set(doctors.map((d) => d.specialization))];

// Color map for specialization badges
const badgeColors = {
  Cardiology: "bg-red-100 text-red-700",
  Neurology: "bg-purple-100 text-purple-700",
  Pediatrics: "bg-yellow-100 text-yellow-700",
  Orthopedics: "bg-orange-100 text-orange-700",
  Dermatology: "bg-pink-100 text-pink-700",
  "General Medicine": "bg-green-100 text-green-700",
  Gynecology: "bg-rose-100 text-rose-700",
  Ophthalmology: "bg-blue-100 text-blue-700",
};

export default function Doctors() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedSpec, setSelectedSpec] = useState("All");

  // Filter doctors by search text and selected specialization
  const filtered = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesSpec =
      selectedSpec === "All" || doc.specialization === selectedSpec;
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Our Doctors</h1>
          <p className="text-slate-500 mt-1">
            Find the right specialist and book your appointment.
          </p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search input */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-base">
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by doctor name..."
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          {/* Specialization filter */}
          <select
            value={selectedSpec}
            onChange={(e) => setSelectedSpec(e.target.value)}
            className="px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 sm:w-52"
          >
            {specializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-400 mb-4">
          Showing {filtered.length} doctor{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Doctors grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="text-5xl mb-4">🩺</div>
            <p className="text-slate-500">No doctors match your search.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onBook={() => navigate(`/book/${doc.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Individual doctor card
function DoctorCard({ doctor, onBook }) {
  const badgeClass =
    badgeColors[doctor.specialization] || "bg-slate-100 text-slate-700";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      {/* Avatar */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
          {doctor.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 text-sm truncate">
            {doctor.name}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-xs text-slate-500">{doctor.rating}</span>
          </div>
        </div>
      </div>

      {/* Specialization badge */}
      <span
        className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${badgeClass}`}
      >
        {doctor.specialization}
      </span>

      {/* Experience */}
      <p className="text-sm text-slate-500 mt-3">
        <span className="font-medium text-slate-700">{doctor.experience}</span>{" "}
        years experience
      </p>

      {/* Book button */}
      <button
        onClick={onBook}
        className="mt-4 w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
      >
        Book Appointment
      </button>
    </div>
  );
}