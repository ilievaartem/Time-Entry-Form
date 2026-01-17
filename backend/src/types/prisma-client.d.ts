declare module "@prisma/client" {
  class PrismaClient {
    entry: {
      findMany: (args?: unknown) => Promise<unknown[]>;
      create: (args: unknown) => Promise<unknown>;
      aggregate: (args: unknown) => Promise<{ _sum: { hours: number | null } }>;
    };
  }

  export { PrismaClient };
}
