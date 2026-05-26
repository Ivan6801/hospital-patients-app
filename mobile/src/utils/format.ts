const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function formatDateTime(value: string) {
  try {
    return dateFormatter.format(new Date(value));
  } catch {
    return value;
  }
}

export function isoInputToApiDateTime(value: string) {
  return new Date(value).toISOString();
}

export function apiDateTimeToInput(value: string) {
  const parsed = new Date(value);
  const timezoneOffset = parsed.getTimezoneOffset() * 60000;
  const localDate = new Date(parsed.getTime() - timezoneOffset);
  return localDate.toISOString().slice(0, 16);
}

export function statusLabel(status: string) {
  const labels: Record<string, string> = {
    stable: "Estable",
    observation: "Observación",
    critical: "Crítico",
    discharged: "Alta",
    scheduled: "Programada",
    in_progress: "En curso",
    completed: "Completada",
    cancelled: "Cancelada",
  };

  return labels[status] || status;
}
