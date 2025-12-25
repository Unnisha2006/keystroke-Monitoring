import StatsCards from "@/components/dashboard/stats-cards";
import ActivityChart from "@/components/dashboard/activity-chart";
import KeystrokeTimeline from "@/components/dashboard/keystroke-timeline";
import RecentAlertsTable from "@/components/dashboard/recent-alerts-table";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-headline font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time overview of system activity.
        </p>
      </header>
      <StatsCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <div className="lg:col-span-1">
          <RecentAlertsTable />
        </div>
      </div>
      <KeystrokeTimeline />
    </div>
  );
}
