function parseDateOnly(value: string): Date | null {
  if (!value || typeof value !== "string") {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

function formatDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function getUtcDateRange(dateString: string) {
  const start = parseDateOnly(dateString);

  if (!start) {
    throw new Error("Invalid date.");
  }

  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);

  return { start, end };
}

export { parseDateOnly, formatDateOnly, getUtcDateRange };
