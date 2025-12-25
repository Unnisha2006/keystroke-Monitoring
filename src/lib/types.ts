export interface KeystrokeLog {
  id: string;
  timestamp: Date;
  application: string;
  keystrokes: string;
  session_id: string;
}

export interface AppSession {
  id: string;
  application: string;
  startTime: Date;
  endTime: Date;
}

export interface KeywordAlert {
  id: string;
  timestamp: Date;
  keyword: string;
  context: string;
  log_id: string;
  application: string;
}
