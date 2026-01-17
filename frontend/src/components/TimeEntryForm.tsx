import { useState } from "react";
import type { EntryInput } from "../types/entry";
import { createEntry } from "../api";

type Props = {
  projects: string[];
  onSaved: () => void;
};

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function TimeEntryForm({ projects, onSaved }: Props) {
  const [date, setDate] = useState(getToday());
  const [project, setProject] = useState(projects[0] || "");
  const [hours, setHours] = useState("1");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!date || !project || !description) {
      setError("All fields are required.");
      return;
    }

    const hoursNumber = Number(hours);

    if (!Number.isFinite(hoursNumber) || hoursNumber <= 0) {
      setError("Hours must be a positive number.");
      return;
    }

    const payload: EntryInput = {
      date,
      project,
      hours: hoursNumber,
      description
    };

    try {
      setIsSaving(true);
      await createEntry(payload);
      setDescription("");
      setHours("1");
      onSaved();
    } catch (savedError) {
      const message = savedError instanceof Error ? savedError.message : "Save failed.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Time Entry</h2>
      <label>
        Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </label>
      <label>
        Project
        <select value={project} onChange={(event) => setProject(event.target.value)}>
          {projects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label>
        Hours
        <input
          type="number"
          min="0"
          step="0.25"
          value={hours}
          onChange={(event) => setHours(event.target.value)}
        />
      </label>
      <label>
        Work description
        <textarea
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>
      {error ? <div className="error">{error}</div> : null}
      <button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

export default TimeEntryForm;
