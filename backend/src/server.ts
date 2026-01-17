import express from "express";
import cors from "cors";
import entriesRouter from "./routes/entries";

type ServerOptions = {
  corsOrigin?: string | string[];
};

function createServer(options: ServerOptions = {}) {
  const app = express();

  app.use(cors({ origin: options.corsOrigin }));
  app.use(express.json());

  app.get("/", (_request, response) => {
    return response.json({ status: "ok", message: "Use /entries or /health" });
  });

  app.get("/health", (_request, response) => {
    return response.json({ status: "ok" });
  });

  app.use("/entries", entriesRouter);

  return app;
}

export { createServer };
