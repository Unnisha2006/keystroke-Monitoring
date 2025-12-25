import KeywordManager from "@/components/alerts/keyword-manager";
import AlertsTable from "@/components/alerts/alerts-table";
import { mockKeywords, mockAlerts } from "@/lib/mock-data";

export default function AlertsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-headline font-bold">Alerts</h1>
        <p className="text-muted-foreground">
          Manage keywords and review all triggered alerts.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <KeywordManager initialKeywords={mockKeywords} />
        </div>
        <div className="lg:col-span-2">
          <AlertsTable alerts={mockAlerts} />
        </div>
      </div>
    </div>
  );
}
