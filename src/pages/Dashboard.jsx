import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { appointments, deleteAppointment, user } = useApp();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back,{" "}
            <span className="text-teal-600 capitalize">{user?.name}</span> 👋
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your upcoming appointments below.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              Total Appointments
            </p>
            <p className="text-3xl font-bold text-teal-600 mt-1">
              {appointments.length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              Upcoming
            </p>
            <p className="text-3xl font-bold text-blue-600 mt-1">
              {appointments.length}
            </p>
          </div>
          <div className="bg-teal-600 rounded-xl p-5 col-span-2 sm:col-span-1 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-teal-100 uppercase tracking-wide">
                Book New
              </p>
              <p className="text-sm text-white mt-1">Find a doctor</p>
            </div>
            <Link
              to="/doctors"
              className="bg-white text-teal-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-teal-50 transition-colors"
            >
              Browse →
            </Link>
          </div>
        </div>

        {/* Appointments section */}
        <div>
          <h2 className="text-lg font-semibold text-slate-700 mb-4">
            Your Appointments
          </h2>

          {/* Empty state */}
          {appointments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-lg font-semibold text-slate-600">
                No appointments yet
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                Browse our doctors and book your first appointment.
              </p>
              <Link
                to="/doctors"
                className="inline-block mt-5 bg-teal-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-teal-700 transition-colors"
              >
                Find a Doctor
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {appointments.map((appt) => (
                <AppointmentCard
                  key={appt.id}
                  appt={appt}
                  onDelete={deleteAppointment}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Individual appointment card component
function AppointmentCard({ appt, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      {/* Doctor name header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center font-bold text-sm">
            {appt.doctorName
              .split(" ")
              .slice(1)
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="font-semibold text-slate-700 text-sm">
              {appt.doctorName}
            </p>
            <p className="text-xs text-teal-600">{appt.specialization}</p>
          </div>
        </div>
      </div>

      {/* Appointment details */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-slate-600">
          <span className="text-base">👤</span>
          <span>{appt.patientName}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <span className="text-base">📅</span>
          <span>{appt.date}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <span className="text-base">🕐</span>
          <span>{appt.timeSlot}</span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(appt.id)}
        className="mt-4 w-full text-sm text-red-500 border border-red-200 hover:bg-red-50 py-2 rounded-lg transition-colors font-medium"
      >
        Cancel Appointment
      </button>
    </div>
  );
}