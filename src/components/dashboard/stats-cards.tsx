import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Keyboard, AlertTriangle, Monitor, Activity } from "lucide-react";
import { stats } from "@/lib/mock-data";

const StatsCards = () => {
  const statItems = [
    {
      title: "Total Keystrokes",
      value: stats.totalKeystrokes.toLocaleString(),
      icon: Keyboard,
      description: "Recorded in the last 24 hours",
    },
    {
      title: "Active Sessions",
      value: stats.totalSessions.toLocaleString(),
      icon: Activity,
      description: "User sessions logged",
    },
    {
      title: "Triggered Alerts",
      value: stats.totalAlerts.toLocaleString(),
      icon: AlertTriangle,
      description: "Keyword matches detected",
    },
    {
      title: "Monitored Apps",
      value: stats.activeApps.toLocaleString(),
      icon: Monitor,
      description: "Unique applications tracked",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
