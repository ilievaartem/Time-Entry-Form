import { formatDateOnly, getUtcDateRange, parseDateOnly } from "../utils/dateUtils";
import type { EntryRecord } from "../repositories/entryRepository";
import { create, findAll, getTotalHoursForDate as getTotalHoursForDateRange } from "../repositories/entryRepository";

type EntryInput = {
  date: string;
  project: string;
  hours: number;
  description: string;
};

const MAX_HOURS_PER_DAY = 24;

class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

async function listEntries() {
  const entries = await findAll();

  return entries.map((entry: EntryRecord) => {
    return {
      id: entry.id,
      date: formatDateOnly(entry.date),
      project: entry.project,
      hours: entry.hours,
      description: entry.description
    };
  });
}

async function getTotalHoursForDate(dateString: string) {
  const range = getUtcDateRange(dateString);
  return getTotalHoursForDateRange(range.start, range.end);
}

async function createEntry(input: EntryInput) {
  if (!input.date || !input.project || !input.description) {
    throw new ValidationError("All fields are required.");
  }

  if (!Number.isFinite(input.hours) || input.hours <= 0) {
    throw new ValidationError("Hours must be a positive number.");
  }

  const parsedDate = parseDateOnly(input.date);

  if (!parsedDate) {
    throw new ValidationError("Invalid date.");
  }

  const existingHours = await getTotalHoursForDate(input.date);

  if (existingHours + input.hours > MAX_HOURS_PER_DAY) {
    throw new ValidationError("Maximum 24 hours per date.");
  }

  const created = await create({
    date: parsedDate,
    project: input.project,
    hours: input.hours,
    description: input.description
  });

  return {
    id: created.id,
    date: formatDateOnly(created.date),
    project: created.project,
    hours: created.hours,
    description: created.description
  };
}

export { listEntries, getTotalHoursForDate, createEntry, ValidationError };
