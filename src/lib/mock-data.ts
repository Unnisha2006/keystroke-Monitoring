import { subHours, subMinutes, addMinutes } from 'date-fns';
import type { KeystrokeLog, AppSession, KeywordAlert } from '@/lib/types';

const now = new Date();

const users = ['admin', 'j.doe', 's.smith'];
const apps = ['chrome.exe', 'vscode.exe', 'slack.exe', 'explorer.exe', 'powershell.exe'];
const keywords = ['password', 'secret', 'confidential', 'ssn', 'credit card'];

const sessions: AppSession[] = [];
const logs: KeystrokeLog[] = [];
const alerts: KeywordAlert[] = [];

// Generate sessions for the last 24 hours
for (let i = 0; i < 50; i++) {
  const startTime = subHours(now, Math.random() * 24);
  const endTime = addMinutes(startTime, Math.random() * 60 + 5);
  const session: AppSession = {
    id: `session_${i}`,
    application: apps[Math.floor(Math.random() * apps.length)],
    startTime,
    endTime,
  };
  sessions.push(session);
}
sessions.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());


const commonWords = "the of and a to in is you that it he was for on are as with his they I at be this have from or one had by words but not".split(" ");
const generateRandomText = (length: number) => {
  let text = '';
  for (let i = 0; i < length; i++) {
    text += commonWords[Math.floor(Math.random() * commonWords.length)] + ' ';
  }
  return text.trim();
};

// Generate keystroke logs within sessions
sessions.forEach(session => {
  const logCount = Math.floor(Math.random() * 10 + 1);
  for (let j = 0; j < logCount; j++) {
    const timestamp = new Date(
      session.startTime.getTime() +
        Math.random() * (session.endTime.getTime() - session.startTime.getTime())
    );
    
    let keystrokes = generateRandomText(Math.floor(Math.random() * 10 + 3));
    
    // Occasionally insert a keyword
    if (Math.random() > 0.8) {
        const keyword = keywords[Math.floor(Math.random() * keywords.length)];
        keystrokes = `${generateRandomText(3)} ${keyword} ${generateRandomText(3)}`;
    }

    const log: KeystrokeLog = {
      id: `log_${session.id}_${j}`,
      timestamp,
      application: session.application,
      keystrokes,
      session_id: session.id,
    };
    logs.push(log);
  }
});

logs.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

// Generate alerts from logs
logs.forEach(log => {
    keywords.forEach(keyword => {
        if (log.keystrokes.includes(keyword)) {
            const alert: KeywordAlert = {
                id: `alert_${log.id}_${keyword}`,
                timestamp: log.timestamp,
                keyword,
                context: log.keystrokes,
                log_id: log.id,
                application: log.application,
            };
            alerts.push(alert);
        }
    });
});

alerts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

export const mockSessions: AppSession[] = sessions;
export const mockLogs: KeystrokeLog[] = logs;
export const mockAlerts: KeywordAlert[] = alerts;
export const mockKeywords: string[] = keywords;

export const stats = {
  totalKeystrokes: logs.reduce((acc, log) => acc + log.keystrokes.length, 0),
  totalSessions: sessions.length,
  totalAlerts: alerts.length,
  activeApps: new Set(sessions.map(s => s.application)).size,
};

export const activityByHour = Array.from({ length: 24 }).map((_, i) => {
    const hour = subHours(now, 23-i);
    const strokes = logs.filter(log => log.timestamp.getHours() === hour.getHours() && log.timestamp.getDate() === hour.getDate()).reduce((acc, log) => acc + log.keystrokes.length, 0);
    return {
        name: `${hour.getHours()}:00`,
        keystrokes: strokes,
    };
});
