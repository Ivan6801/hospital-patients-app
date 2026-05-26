import { useEffect, useState } from "react";

import { apiRequest } from "../api/client";
import type { PatientDetail } from "../types/patient";

const fallbackDetail: PatientDetail = {
  id: 1,
  medical_record_number: "HSP-2026-001",
  first_name: "Mariana",
  last_name: "López",
  status: "stable",
  room_number: "302-B",
  diagnosis: "Monitoreo postoperatorio.",
  appointments: [
    {
      id: 1,
      patient: 1,
      scheduled_for: "2026-05-26T09:00:00-07:00",
      doctor: 1,
      doctor_name: "Dra. Elena Ruiz",
      reason: "Revisión general",
      notes: "Control de signos vitales.",
      status: "scheduled",
    },
  ],
  clinical_notes: [
    {
      id: 1,
      author_name: "Dra. Elena Ruiz",
      note: "Paciente estable, responde bien al tratamiento.",
      created_at: "2026-05-25T08:00:00-07:00",
    },
  ],
};

export function usePatientDetail(id?: string) {
  const [patient, setPatient] = useState<PatientDetail | null>(fallbackDetail);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadPatient() {
      if (!id) {
        setLoading(false);
        setError("Paciente no encontrado.");
        return;
      }

      try {
        const data = await apiRequest<PatientDetail>(`/patients/${id}/`);
        if (mounted) {
          setPatient(data);
          setError("");
        }
      } catch {
        if (mounted) {
          setError("Mostrando expediente demo mientras el backend no está disponible.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPatient();

    return () => {
      mounted = false;
    };
  }, [id]);

  return { patient, loading, error };
}
