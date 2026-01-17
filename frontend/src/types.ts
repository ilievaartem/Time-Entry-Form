type Entry = {
  id: number;
  date: string;
  project: string;
  hours: number;
  description: string;
};

type EntryInput = {
  date: string;
  project: string;
  hours: number;
  description: string;
};

export type { Entry, EntryInput };
