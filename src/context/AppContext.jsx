import { createContext, useContext, useState } from "react";

// Create the context
const AppContext = createContext();

// Custom hook for easy consumption
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  // Auth state — stores logged-in user info
  const [user, setUser] = useState(null);

  // Appointments list — each entry is one booked appointment
  const [appointments, setAppointments] = useState([]);

  // Login: accept any email/password (fake auth)
  const login = (email, password) => {
    if (email && password) {
      setUser({ email, name: email.split("@")[0] });
      return true;
    }
    return false;
  };

  // Logout: clear user state
  const logout = () => setUser(null);

  // Book a new appointment
  const bookAppointment = (appointment) => {
    setAppointments((prev) => [
      ...prev,
      { ...appointment, id: Date.now() }, // unique id using timestamp
    ]);
  };

  // Delete an appointment by id
  const deleteAppointment = (id) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        appointments,
        bookAppointment,
        deleteAppointment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}