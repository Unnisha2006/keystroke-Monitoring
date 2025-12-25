import { KeywordAlert } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Badge } from '../ui/badge';
import { format } from 'date-fns';

interface AlertsTableProps {
  alerts: KeywordAlert[];
}

const AlertsTable = ({ alerts }: AlertsTableProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Alert Log</CardTitle>
        <CardDescription>A complete history of all triggered alerts.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border max-h-[450px] overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keyword</TableHead>
                <TableHead>Application</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length > 0 ? (
                alerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell>
                      <Badge variant="destructive" className="bg-accent text-accent-foreground hover:bg-accent/80">
                        {alert.keyword}
                      </Badge>
                    </TableCell>
                    <TableCell>{alert.application}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(alert.timestamp, 'yyyy-MM-dd HH:mm:ss')}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No alerts have been triggered.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default AlertsTable;
