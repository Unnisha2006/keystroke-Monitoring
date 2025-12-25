import LogsTable from "@/components/reports/logs-table";
import { mockLogs, mockSessions } from "@/lib/mock-data";

export default function ReportsPage() {
  const apps = Array.from(new Set(mockSessions.map((s) => s.application)));

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-headline font-bold">Reports</h1>
        <p className="text-muted-foreground">
          Filter and analyze collected keystroke logs.
        </p>
      </header>
      <LogsTable initialLogs={mockLogs} applications={apps} />
    </div>
  );
}
