import { Request, Response } from "express";
import { ValidationError, createEntry, listEntries } from "../services/entryService";

function badRequest(response: Response, message: string) {
  return response.status(400).json({ message });
}

async function getEntries(request: Request, response: Response) {
  const entries = await listEntries();
  return response.json(entries);
}

async function postEntry(request: Request, response: Response) {
  const { date, project, hours, description } = request.body ?? {};

  const payload = {
    date: typeof date === "string" ? date : "",
    project: typeof project === "string" ? project : "",
    hours: typeof hours === "number" ? hours : Number(hours),
    description: typeof description === "string" ? description : ""
  };

  try {
    const created = await createEntry(payload);
    return response.status(201).json(created);
  } catch (error) {
    if (error instanceof ValidationError) {
      return badRequest(response, error.message);
    }

    return response.status(500).json({ message: "Server error." });
  }
}

export { getEntries, postEntry };
