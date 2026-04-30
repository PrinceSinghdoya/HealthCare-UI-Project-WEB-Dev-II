import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import doctors from "../data/doctors.json";

// Available time slots
const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

export default function BookAppointment() {
  const { id } = useParams(); // doctor id from URL
  const navigate = useNavigate();
  const { bookAppointment } = useApp();

  // Find the doctor by id
  const doctor = doctors.find((d) => String(d.id) === id);

  // Form state
  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // If doctor not found, show error
  if (!doctor) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl">🩺</p>
          <p className="text-slate-600 mt-2">Doctor not found.</p>
          <button
            onClick={() => navigate("/doctors")}
            className="mt-4 text-teal-600 underline text-sm"
          >
            Back to Doctors
          </button>
        </div>
      </div>
    );
  }

  // Get today's date in YYYY-MM-DD format for min date attribute
  const today = new Date().toISOString().split("T")[0];

  // Validate the form fields
  const validate = () => {
    const newErrors = {};
    if (!patientName.trim()) {
      newErrors.patientName = "Patient name is required.";
    } else if (patientName.trim().length < 2) {
      newErrors.patientName = "Name must be at least 2 characters.";
    }
    if (!date) {
      newErrors.date = "Please select a date.";
    }
    if (!timeSlot) {
      newErrors.timeSlot = "Please select a time slot.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save appointment via context
    bookAppointment({
      doctorName: doctor.name,
      specialization: doctor.specialization,
      patientName: patientName.trim(),
      date,
      timeSlot,
    });

    setSubmitted(true);

    // Redirect to dashboard after a short delay
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Back link */}
        <button
          onClick={() => navigate("/doctors")}
          className="text-sm text-slate-500 hover:text-teal-600 mb-6 flex items-center gap-1 transition-colors"
        >
          ← Back to Doctors
        </button>

        {/* Doctor summary card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
            {doctor.avatar}
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">{doctor.name}</h2>
            <p className="text-sm text-teal-600">{doctor.specialization}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {doctor.experience} years experience · ★ {doctor.rating}
            </p>
          </div>
        </div>

        {/* Success message */}
        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="text-lg font-semibold text-green-700">
              Appointment Booked!
            </h3>
            <p className="text-green-600 text-sm mt-1">
              Redirecting to dashboard...
            </p>
          </div>
        ) : (
          // Booking form
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h1 className="text-xl font-bold text-slate-800 mb-6">
              Book an Appointment
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Patient Name */}
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1.5">
                  Patient Name
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setErrors((prev) => ({ ...prev, patientName: "" }));
                  }}
                  placeholder="Enter patient's full name"
                  className={`w-full px-4 py-3 border rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition ${
                    errors.patientName
                      ? "border-red-300 bg-red-50"
                      : "border-slate-200"
                  }`}
                />
                {errors.patientName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.patientName}
                  </p>
                )}
              </div>

              {/* Appointment Date */}
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1.5">
                  Appointment Date
                </label>
                <input
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setErrors((prev) => ({ ...prev, date: "" }));
                  }}
                  className={`w-full px-4 py-3 border rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition ${
                    errors.date ? "border-red-300 bg-red-50" : "border-slate-200"
                  }`}
                />
                {errors.date && (
                  <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                )}
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Time Slot
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => {
                        setTimeSlot(slot);
                        setErrors((prev) => ({ ...prev, timeSlot: "" }));
                      }}
                      className={`py-2 px-2 text-xs font-medium rounded-lg border transition-colors ${
                        timeSlot === slot
                          ? "bg-teal-600 text-white border-teal-600"
                          : "bg-white text-slate-600 border-slate-200 hover:border-teal-400 hover:text-teal-600"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {errors.timeSlot && (
                  <p className="text-red-500 text-xs mt-1">{errors.timeSlot}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm mt-2"
              >
                Confirm Appointment
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}