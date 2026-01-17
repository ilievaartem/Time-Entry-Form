import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type EntryRecord = {
  id: number;
  date: Date;
  project: string;
  hours: number;
  description: string;
};

async function findAll(): Promise<EntryRecord[]> {
  return (await prisma.entry.findMany({
    orderBy: [{ date: "desc" }, { id: "desc" }]
  })) as EntryRecord[];
}

async function create(record: Omit<EntryRecord, "id">): Promise<EntryRecord> {
  return (await prisma.entry.create({
    data: record
  })) as EntryRecord;
}

async function getTotalHoursForDate(start: Date, end: Date): Promise<number> {
  const result = await prisma.entry.aggregate({
    where: {
      date: {
        gte: start,
        lt: end
      }
    },
    _sum: {
      hours: true
    }
  });

  return result._sum.hours ?? 0;
}

export type { EntryRecord };
export { findAll, create, getTotalHoursForDate };
