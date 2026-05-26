import { useEffect, useState } from "react";

import { apiRequest } from "../api/client";
import type { PatientListItem } from "../types/patient";

const fallbackPatients: PatientListItem[] = [
  {
    id: 1,
    medical_record_number: "HSP-2026-001",
    first_name: "Mariana",
    last_name: "López",
    status: "stable",
    room_number: "302-B",
    attending_doctor_name: "Dr. Elena Ruiz",
  },
  {
    id: 2,
    medical_record_number: "HSP-2026-002",
    first_name: "Jorge",
    last_name: "Mendoza",
    status: "observation",
    room_number: "115-A",
    attending_doctor_name: "Dr. Carlos Ibarra",
  },
];

export function usePatients() {
  const [patients, setPatients] = useState<PatientListItem[]>(fallbackPatients);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadPatients() {
      try {
        const data = await apiRequest<PatientListItem[]>("/patients/");
        if (mounted) {
          setPatients(data);
          setError("");
        }
      } catch {
        if (mounted) {
          setError("Mostrando datos demo mientras el backend no está disponible.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPatients();

    return () => {
      mounted = false;
    };
  }, []);

  return { patients, loading, error };
}
