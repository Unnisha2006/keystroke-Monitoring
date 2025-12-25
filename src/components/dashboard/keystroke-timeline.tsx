'use client';
import React, { useState, useEffect } from 'react';
import { subHours } from 'date-fns';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { mockSessions, mockLogs } from '@/lib/mock-data';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AppSession } from '@/lib/types';
import { cn } from '@/lib/utils';

const appColors: { [key: string]: string } = {
  'chrome.exe': 'bg-green-500',
  'vscode.exe': 'bg-blue-500',
  'slack.exe': 'bg-purple-500',
  'explorer.exe': 'bg-yellow-500',
  'powershell.exe': 'bg-red-500',
};

const Timeline = () => {
  const [timelineData, setTimelineData] = useState<{
    startTime: Date;
    totalDuration: number;
    hours: Date[];
  } | null>(null);

  useEffect(() => {
    const now = new Date();
    const startTime = subHours(now, 24);
    const totalDuration = now.getTime() - startTime.getTime();
    const hours = Array.from({ length: 24 }, (_, i) => {
      const hour = new Date(startTime.getTime());
      hour.setHours(hour.getHours() + i);
      return hour;
    });
    setTimelineData({ startTime, totalDuration, hours });
  }, []);

  const getPosition = (date: Date) => {
    if (!timelineData) return 0;
    return ((date.getTime() - timelineData.startTime.getTime()) / timelineData.totalDuration) * 100;
  };

  const getWidth = (session: AppSession) => {
    if (!timelineData) return 0;
    const duration = session.endTime.getTime() - session.startTime.getTime();
    return (duration / timelineData.totalDuration) * 100;
  };

  if (!timelineData) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Activity Timeline</CardTitle>
                <CardDescription>Visual representation of application sessions over the last 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative w-full h-48 rounded-lg bg-muted/30 p-4 animate-pulse"></div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Activity Timeline</CardTitle>
        <CardDescription>Visual representation of application sessions over the last 24 hours.</CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="relative w-full h-48 overflow-x-auto rounded-lg bg-muted/30 p-4">
            <div className="relative h-full w-full">
              {/* Hour markers */}
              <div className="flex h-full border-l border-border">
                {timelineData.hours.map((hour, index) => (
                  <div
                    key={index}
                    className="flex-1 border-r border-dashed border-border/50 relative pt-4"
                  >
                    <span className="absolute -top-1 left-1 text-xs text-muted-foreground">
                      {hour.getHours()}:00
                    </span>
                  </div>
                ))}
              </div>

              {/* Session blocks */}
              <div className="absolute top-10 bottom-10 left-0 right-0">
                {mockSessions.map((session) => (
                  <Tooltip key={session.id}>
                    <TooltipTrigger asChild>
                      <div
                        className={cn(
                          "absolute h-8 rounded-md opacity-80 hover:opacity-100 transition-opacity cursor-pointer",
                          appColors[session.application] || 'bg-gray-500'
                        )}
                        style={{
                          left: `${getPosition(session.startTime)}%`,
                          width: `${getWidth(session)}%`,
                        }}
                      ></div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-semibold">{session.application}</p>
                      <p className="text-sm">
                        {session.startTime.toLocaleTimeString()} - {session.endTime.toLocaleTimeString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {mockLogs.filter(l => l.session_id === session.id).length} log entries
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
};

export default Timeline;
