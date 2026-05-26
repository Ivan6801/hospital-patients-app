export type PatientListItem = {
  id: number;
  medical_record_number: string;
  first_name: string;
  last_name: string;
  status: string;
  room_number: string;
  attending_doctor_name?: string;
};

export type Appointment = {
  id: number;
  patient: number;
  scheduled_for: string;
  doctor: number;
  doctor_name?: string;
  reason: string;
  notes: string;
  status: string;
};

export type Doctor = {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  specialty: string;
  license_number: string;
};

export type ClinicalNote = {
  id: number;
  author_name?: string;
  note: string;
  created_at: string;
};

export type PatientDetail = {
  id: number;
  medical_record_number: string;
  first_name: string;
  last_name: string;
  status: string;
  room_number: string;
  diagnosis: string;
  appointments: Appointment[];
  clinical_notes: ClinicalNote[];
};

export type PatientWritePayload = {
  medical_record_number: string;
  first_name: string;
  last_name: string;
  birth_date: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  blood_type: string;
  allergies: string;
  diagnosis: string;
  status: string;
  attending_doctor: number | null;
  room_number: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
};

export type AppointmentWritePayload = {
  patient: number;
  doctor: number;
  scheduled_for: string;
  reason: string;
  notes: string;
  status: string;
};
