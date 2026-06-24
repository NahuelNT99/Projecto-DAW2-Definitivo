export interface Appointment {
  id?: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  status?: 'CONFIRMED' | 'CANCELLED';
  // Campo opcional para mostrar el nombre del doctor en la UI
  doctorName?: string;
}
