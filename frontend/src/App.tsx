import { useEffect, useState } from "react";
import TimeEntryForm from "./components/TimeEntryForm";
import EntryHistory from "./components/EntryHistory";
import { fetchEntries } from "./api";
import type { Entry } from "./types/entry";

const PROJECTS = [
  "Viso Internal",
  "Client A",
  "Client B",
  "Personal Development"
];

function App() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadEntries() {
    try {
      setLoading(true);
      setError("");
      const data = await fetchEntries();
      setEntries(data);
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : "Failed to load.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  return (
    <div className="page">
      <header>
        <h1>Time Tracker</h1>
      </header>
      <main>
        <TimeEntryForm projects={PROJECTS} onSaved={loadEntries} />
        {error ? <div className="error">{error}</div> : null}
        {loading ? <div className="card">Loading...</div> : null}
        {!loading ? <EntryHistory entries={entries} /> : null}
      </main>
    </div>
  );
}

export default App;
