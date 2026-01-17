import type { Entry } from "../types/entry";

type Props = {
  entries: Entry[];
};

function groupEntries(entries: Entry[]) {
  const groups: Record<string, Entry[]> = {};

  entries.forEach((entry) => {
    if (!groups[entry.date]) {
      groups[entry.date] = [];
    }

    groups[entry.date].push(entry);
  });

  return groups;
}

function sumHours(entries: Entry[]) {
  return entries.reduce((total, entry) => total + entry.hours, 0);
}

function EntryHistory({ entries }: Props) {
  const groups = groupEntries(entries);
  const dates = Object.keys(groups).sort((a, b) => b.localeCompare(a));
  const grandTotal = sumHours(entries);

  if (entries.length === 0) {
    return <div className="card">No entries yet.</div>;
  }

  return (
    <div className="card">
      <h2>Entry History</h2>
      {dates.map((date) => {
        const dayEntries = groups[date];
        const dayTotal = sumHours(dayEntries);

        return (
          <div key={date} className="history-day">
            <div className="history-day-header">
              <span>{date}</span>
              <span>Total: {dayTotal.toFixed(2)}h</span>
            </div>
            <div className="history-grid">
              <div className="history-row header">
                <div>Date</div>
                <div>Project</div>
                <div>Hours</div>
                <div>Description</div>
              </div>
              {dayEntries.map((entry) => (
                <div className="history-row" key={entry.id}>
                  <div>{entry.date}</div>
                  <div>{entry.project}</div>
                  <div>{entry.hours.toFixed(2)}</div>
                  <div>{entry.description}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <div className="grand-total">Grand total: {grandTotal.toFixed(2)}h</div>
    </div>
  );
}

export default EntryHistory;
