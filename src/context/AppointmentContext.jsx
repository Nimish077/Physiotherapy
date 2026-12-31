import { createContext, useContext, useState, useCallback } from 'react';

const AppointmentContext = createContext(null);

export function AppointmentProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState({ service: '', therapist: '' });

  const openBooking = useCallback(({ service = '', therapist = '' } = {}) => {
    setPreset({ service, therapist });
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <AppointmentContext.Provider value={{ isOpen, preset, openBooking, closeBooking }}>
      {children}
    </AppointmentContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppointment() {
  const ctx = useContext(AppointmentContext);
  if (!ctx) {
    throw new Error('useAppointment must be used within AppointmentProvider');
  }
  return ctx;
}
